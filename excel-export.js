/* ============================================
   LOFE CANDLES - EXCEL EXPORT MODULE
   Auto-appends each confirmed order to an Excel file
   ============================================ */

const ExcelJS = require('exceljs');
const path = require('path');
const fs = require('fs');

const EXCEL_PATH = path.join(__dirname, 'lofe_orders.xlsx');

/**
 * Appends an order row to the Excel workbook.
 * Creates the file with headers + styling if it doesn't exist yet.
 *
 * @param {Object} order
 * @param {string} order.orderId
 * @param {string} order.date
 * @param {string} order.customerName
 * @param {string} order.email
 * @param {string} order.phone
 * @param {string} order.address
 * @param {Array}  order.items - [{productId, name, price, qty}]
 * @param {number} order.subtotal
 * @param {number} order.shipping
 * @param {number} order.total
 * @param {string} order.paymentId
 * @param {string} order.paymentStatus
 */
async function appendOrderToExcel(order) {
    const workbook = new ExcelJS.Workbook();
    let isNew = false;

    // Load existing workbook or create new one
    if (fs.existsSync(EXCEL_PATH)) {
        await workbook.xlsx.readFile(EXCEL_PATH);
    } else {
        isNew = true;
    }

    // ---- ORDERS SHEET ----
    let ordersSheet = workbook.getWorksheet('Orders');
    if (!ordersSheet) {
        ordersSheet = workbook.addWorksheet('Orders', {
            properties: { tabColor: { argb: '8A4F37' } }
        });

        // Define columns
        ordersSheet.columns = [
            { header: 'Order ID', key: 'orderId', width: 20 },
            { header: 'Date', key: 'date', width: 22 },
            { header: 'Customer Name', key: 'customerName', width: 25 },
            { header: 'Email', key: 'email', width: 30 },
            { header: 'Phone', key: 'phone', width: 18 },
            { header: 'Shipping Address', key: 'address', width: 40 },
            { header: 'Products', key: 'products', width: 45 },
            { header: 'Quantities', key: 'quantities', width: 15 },
            { header: 'Subtotal ($)', key: 'subtotal', width: 14 },
            { header: 'Shipping ($)', key: 'shipping', width: 14 },
            { header: 'Total ($)', key: 'total', width: 14 },
            { header: 'Payment ID', key: 'paymentId', width: 28 },
            { header: 'Payment Status', key: 'paymentStatus', width: 16 },
        ];

        // Style header row
        const headerRow = ordersSheet.getRow(1);
        headerRow.eachCell((cell) => {
            cell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: '8A4F37' }
            };
            cell.font = {
                bold: true,
                color: { argb: 'FFFFFF' },
                size: 11,
                name: 'Calibri'
            };
            cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
            cell.border = {
                top: { style: 'thin', color: { argb: '6E3822' } },
                bottom: { style: 'thin', color: { argb: '6E3822' } },
                left: { style: 'thin', color: { argb: '6E3822' } },
                right: { style: 'thin', color: { argb: '6E3822' } }
            };
        });
        headerRow.height = 28;

        // Freeze header row
        ordersSheet.views = [{ state: 'frozen', ySplit: 1 }];

        // Auto-filter
        ordersSheet.autoFilter = {
            from: { row: 1, column: 1 },
            to: { row: 1, column: 13 }
        };
    }

    // Format items into readable strings
    const productNames = order.items.map(i => i.name).join(', ');
    const quantities = order.items.map(i => `${i.name}: ${i.qty}`).join(', ');
    const formattedDate = new Date(order.date).toLocaleString('en-IN', {
        year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
    });

    // Add order row
    const newRow = ordersSheet.addRow({
        orderId: order.orderId,
        date: formattedDate,
        customerName: order.customerName,
        email: order.email,
        phone: order.phone,
        address: order.address,
        products: productNames,
        quantities: quantities,
        subtotal: order.subtotal,
        shipping: order.shipping,
        total: order.total,
        paymentId: order.paymentId,
        paymentStatus: order.paymentStatus
    });

    // Style data row
    const rowIdx = newRow.number;
    const isEvenRow = rowIdx % 2 === 0;
    newRow.eachCell((cell, colNumber) => {
        cell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: isEvenRow ? 'FFF8F0' : 'FFFFFF' }
        };
        cell.font = { size: 10, name: 'Calibri' };
        cell.alignment = { vertical: 'middle', wrapText: true };
        cell.border = {
            bottom: { style: 'thin', color: { argb: 'E0C8BE' } }
        };

        // Highlight Total column
        if (colNumber === 11) {
            cell.font = { bold: true, size: 10, name: 'Calibri', color: { argb: '8A4F37' } };
        }

        // Center-align amounts
        if (colNumber >= 9 && colNumber <= 11) {
            cell.alignment = { vertical: 'middle', horizontal: 'right' };
            cell.numFmt = '#,##0.00';
        }

        // Payment status color
        if (colNumber === 13) {
            cell.alignment = { vertical: 'middle', horizontal: 'center' };
            if (cell.value === 'Paid') {
                cell.font = { bold: true, size: 10, name: 'Calibri', color: { argb: '2E7D32' } };
            } else {
                cell.font = { bold: true, size: 10, name: 'Calibri', color: { argb: 'E65100' } };
            }
        }
    });

    // ---- ORDER ITEMS SHEET ----
    let itemsSheet = workbook.getWorksheet('Order Items');
    if (!itemsSheet) {
        itemsSheet = workbook.addWorksheet('Order Items', {
            properties: { tabColor: { argb: 'E09679' } }
        });

        itemsSheet.columns = [
            { header: 'Order ID', key: 'orderId', width: 20 },
            { header: 'Product ID', key: 'productId', width: 12 },
            { header: 'Product Name', key: 'productName', width: 25 },
            { header: 'Unit Price ($)', key: 'price', width: 16 },
            { header: 'Quantity', key: 'qty', width: 12 },
            { header: 'Line Total ($)', key: 'lineTotal', width: 16 },
        ];

        // Style header
        const itemHeaderRow = itemsSheet.getRow(1);
        itemHeaderRow.eachCell((cell) => {
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'E09679' } };
            cell.font = { bold: true, color: { argb: 'FFFFFF' }, size: 11, name: 'Calibri' };
            cell.alignment = { vertical: 'middle', horizontal: 'center' };
            cell.border = {
                top: { style: 'thin' }, bottom: { style: 'thin' },
                left: { style: 'thin' }, right: { style: 'thin' }
            };
        });
        itemHeaderRow.height = 28;
        itemsSheet.views = [{ state: 'frozen', ySplit: 1 }];
    }

    // Add item rows
    for (const item of order.items) {
        const itemRow = itemsSheet.addRow({
            orderId: order.orderId,
            productId: item.productId,
            productName: item.name,
            price: item.price,
            qty: item.qty,
            lineTotal: item.price * item.qty
        });

        itemRow.eachCell((cell, colNumber) => {
            cell.font = { size: 10, name: 'Calibri' };
            cell.alignment = { vertical: 'middle' };
            if (colNumber >= 4 && colNumber <= 6) {
                cell.alignment = { vertical: 'middle', horizontal: 'right' };
                cell.numFmt = '#,##0.00';
            }
            cell.border = { bottom: { style: 'thin', color: { argb: 'E0C8BE' } } };
        });
    }

    // Save
    await workbook.xlsx.writeFile(EXCEL_PATH);
}

module.exports = { appendOrderToExcel, EXCEL_PATH };

/* ============================================
   LOFE CANDLES - PRODUCT DATA STORE
   ============================================ */

const PRODUCTS = [
    {
        id: 1,
        name: "Velvet Ember",
        category: "scented",
        scent: "Smoky & Sweet",
        mood: "romantic",
        price: 42.00,
        rating: 4.8,
        reviews: 89,
        burnTime: "40+ hours",
        wax: "Soy Wax Blend",
        topNote: "Smoked Vanilla",
        heartNote: "Amber",
        baseNote: "Cedarwood",
        description: "A smoldering blend of smoked vanilla and warm amber, wrapped in a whisper of cedarwood. Velvet Ember creates an atmosphere of intimate warmth, perfect for evenings that demand a touch of drama.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAR13dhJjZzNJl6y1oY7SFCvM18He7bNiRvwn5FasiYXjBLEuNx14S8VBUcQ_cll8jku2AXmvwOUa5lJJ7z5eK_N1hBDoYy-_n5JPRT0XxTSFC0DcQBR_iZE5ZvM6y6UTaRbICFVYMALHO6zVmJYEXWRJqzVq1CuBF9MjWoAq7BbW7OVe9UbW-gyvgg_hnySPdWLnv9SdyapWrmXBziFp5ckNLhHdZ-lcyldriAb17AJ6cABqfvZWyonCz-IaTSfglTea1uLuPiLik",
        images: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAR13dhJjZzNJl6y1oY7SFCvM18He7bNiRvwn5FasiYXjBLEuNx14S8VBUcQ_cll8jku2AXmvwOUa5lJJ7z5eK_N1hBDoYy-_n5JPRT0XxTSFC0DcQBR_iZE5ZvM6y6UTaRbICFVYMALHO6zVmJYEXWRJqzVq1CuBF9MjWoAq7BbW7OVe9UbW-gyvgg_hnySPdWLnv9SdyapWrmXBziFp5ckNLhHdZ-lcyldriAb17AJ6cABqfvZWyonCz-IaTSfglTea1uLuPiLik",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA40N9aKF52kCrmphq8Klh3wH5qf0kq1zrbqy4ct1yUnx2dR6kE7QVxi40W-vZ9fLOwumED07BkydB0Lphm8I_aPzSmTXHnm7x-xB2aV_KD0UbCXZxmsHMPJHj96SgC1kQoYyLf2MWqCzR7Uorso0yoadUBWIDbpPboLVigITPnVZFbKnrauVykvsrvq4bK2kKOCl8YvJaTxJaUvaYFZ2MIVdtNam5sK_ZlAgpxMsPQ93Rs5PocYrFbzQ2M2qOSXhocuhy67EG95Mg",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuB48pt6jeKm8nx5fYKt-ZFooyIfv3rw7oEUFvkkDy8rJwuNMlHiamzMlf5swUXFTP6iIuni4Smtua0PSf9zn5OR0z3TxHJC_ly-8lMHcPINBI3bejsKoo0LILIFTdnlZZttz9kfUlojXc5zBKwybXz-qTHb1Es-ipsMDOjdqO-rVZ7RD7739m72QoIEJpSsJA1pzH3XVRL3ONe2zvcADrZsJElt5BZ1-Xj58p_9wosrMpVNvagG_EeeWenIJ0Pug-hwccQBqXJWZes",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCUAKG1iO-PCPF05cD1SyMNULskqNASMmfcuj15O9gb8sgP8rw4fZKRWXvbmGCAUPsObFIz5HGPU8y1VyzXAO3UjgrxwvDoSYKUJAHgoVxgTBuV0O4Gy_gkW52oig-ZH3VwGw2M6zWFlhgYJEoOE9sLS9TaHtlRmcH0ZuwVqG4lEmmjKbGKBzNIA2AIjlU6s1FEmYBJ_2Lm3rlX4hFW2JuQCco7OIFzEHXGHPuzhJJLopuCd8HLgAWGnFRMSdUgojy73aynDDWN3KE"
        ]
    },
    {
        id: 2,
        name: "Morning Mist",
        category: "scented",
        scent: "Fresh & Botanical",
        mood: "focus",
        price: 38.00,
        rating: 4.6,
        reviews: 67,
        burnTime: "35+ hours",
        wax: "Coconut Wax",
        topNote: "Eucalyptus",
        heartNote: "Green Tea",
        baseNote: "White Musk",
        description: "Awaken your senses with Morning Mist — a crisp blend of eucalyptus and green tea that captures the essence of dawn. Let the clean, botanical notes clear your mind and set the tone for a purposeful day.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvg_SGCVi9Mlr2_eq7et_06vy3jJHlMyZnBtXVWca9lXJMe10iMDuGoeqEATPCnErNrK5Ok4-qOI0A9jE9qBjL1hwQUuqyzaH1K6fHCTl1zk3MN0K23r7A4-IaUheQrJhgy9RGa79XkdJ-T15_JpiYsRlt94H5_HgnUrP2qe1S4aEBv0OF9oSq4M4nEh61_bCo15c_ezw_Wf0gupMz66Ct065cn5jyXyuHLhc4c9SJ5vj771UI5MD8iqv5Wv6bHW2wuqoNytXqPq4",
        images: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDvg_SGCVi9Mlr2_eq7et_06vy3jJHlMyZnBtXVWca9lXJMe10iMDuGoeqEATPCnErNrK5Ok4-qOI0A9jE9qBjL1hwQUuqyzaH1K6fHCTl1zk3MN0K23r7A4-IaUheQrJhgy9RGa79XkdJ-T15_JpiYsRlt94H5_HgnUrP2qe1S4aEBv0OF9oSq4M4nEh61_bCo15c_ezw_Wf0gupMz66Ct065cn5jyXyuHLhc4c9SJ5vj771UI5MD8iqv5Wv6bHW2wuqoNytXqPq4",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDtek3o4kjO3N5ttkPzOxNoXvaNbY0OMbHPKXHNJ-4QiyWXsbohUbl3hg0gS0dd2Zp93vqs11yleKb1M_4zMgEijhfx42f-EFFrWIRxom9-ocx_swZP-n43ZVhv3lmC27NkuQNRUrwJ3t9qu_tiPhTVEQYwuIpXanHovGamNL6H68y98zGHhtloDmSabtyR88wT6aGiDYl7MEy1YVwtXmL4W9R3wy0xy8JSh34hLXBDAZyMxUksc02MHXt_DtMzVyDRF7PP--CND6I",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA40N9aKF52kCrmphq8Klh3wH5qf0kq1zrbqy4ct1yUnx2dR6kE7QVxi40W-vZ9fLOwumED07BkydB0Lphm8I_aPzSmTXHnm7x-xB2aV_KD0UbCXZxmsHMPJHj96SgC1kQoYyLf2MWqCzR7Uorso0yoadUBWIDbpPboLVigITPnVZFbKnrauVykvsrvq4bK2kKOCl8YvJaTxJaUvaYFZ2MIVdtNam5sK_ZlAgpxMsPQ93Rs5PocYrFbzQ2M2qOSXhocuhy67EG95Mg",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDjFrysOabmab4buJbDCsnM_bx-PK7lWtYZZgdZNhjTNxfGkJoNXB_PxfxXRyJzV89PtH05VlFYx4Fck6tB3W_2OvmgQQn3RRpeWwbDwgM1yCdO1T9_kVNTmol8KCBUcaPtN0CIWseJbqkU-FrrVljPDZ55vBfM9VEh5qqkncdKvOdDYpnd6XRHtJxXdwA62BWCtOD5e4zvV2oPw--NNtSZW_tdcQDgJqTc-KuCpek2i86MafbcwsuQ8vIO1gZWFohMfOO11GLqdOk"
        ]
    },
    {
        id: 3,
        name: "Dusk Orchid",
        category: "scented",
        scent: "Floral & Deep",
        mood: "romantic",
        price: 45.00,
        rating: 4.9,
        reviews: 112,
        burnTime: "45+ hours",
        wax: "Soy Wax Blend",
        topNote: "Orchid",
        heartNote: "Plum",
        baseNote: "Dark Musk",
        description: "Dusk Orchid captures that magical twilight hour when colors deepen and the world quiets. Rich orchid petals meet dark plum and a sultry musk base — a candle for those who find beauty in the in-between.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBI4NnXu2H2K7m9nYSbZent9gcJ59AW9h7MZv3wthinexi_yldYe-Gv6jJL64ZPrlw0aPPyPIdrf_Dq4KXePsdt-SCQyd3d94N1jFtGxyIQjnCLRhQCEq9956OCQCf2ZJtjxm9JPpWkwJkBNMl2-qycU2PK7MCrRoToGyzQNvR59AY7NaqMiXGPDua0Fs6ZutELi9xbxTcSE42nSmf2DfUxK3qDj_B5wPKX8efhXYln7Ww1gb1YrcO9oYf1-E0cagcxGwXpq1XMIPM",
        images: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBI4NnXu2H2K7m9nYSbZent9gcJ59AW9h7MZv3wthinexi_yldYe-Gv6jJL64ZPrlw0aPPyPIdrf_Dq4KXePsdt-SCQyd3d94N1jFtGxyIQjnCLRhQCEq9956OCQCf2ZJtjxm9JPpWkwJkBNMl2-qycU2PK7MCrRoToGyzQNvR59AY7NaqMiXGPDua0Fs6ZutELi9xbxTcSE42nSmf2DfUxK3qDj_B5wPKX8efhXYln7Ww1gb1YrcO9oYf1-E0cagcxGwXpq1XMIPM",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA40N9aKF52kCrmphq8Klh3wH5qf0kq1zrbqy4ct1yUnx2dR6kE7QVxi40W-vZ9fLOwumED07BkydB0Lphm8I_aPzSmTXHnm7x-xB2aV_KD0UbCXZxmsHMPJHj96SgC1kQoYyLf2MWqCzR7Uorso0yoadUBWIDbpPboLVigITPnVZFbKnrauVykvsrvq4bK2kKOCl8YvJaTxJaUvaYFZ2MIVdtNam5sK_ZlAgpxMsPQ93Rs5PocYrFbzQ2M2qOSXhocuhy67EG95Mg",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuB48pt6jeKm8nx5fYKt-ZFooyIfv3rw7oEUFvkkDy8rJwuNMlHiamzMlf5swUXFTP6iIuni4Smtua0PSf9zn5OR0z3TxHJC_ly-8lMHcPINBI3bejsKoo0LILIFTdnlZZttz9kfUlojXc5zBKwybXz-qTHb1Es-ipsMDOjdqO-rVZ7RD7739m72QoIEJpSsJA1pzH3XVRL3ONe2zvcADrZsJElt5BZ1-Xj58p_9wosrMpVNvagG_EeeWenIJ0Pug-hwccQBqXJWZes",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCUAKG1iO-PCPF05cD1SyMNULskqNASMmfcuj15O9gb8sgP8rw4fZKRWXvbmGCAUPsObFIz5HGPU8y1VyzXAO3UjgrxwvDoSYKUJAHgoVxgTBuV0O4Gy_gkW52oig-ZH3VwGw2M6zWFlhgYJEoOE9sLS9TaHtlRmcH0ZuwVqG4lEmmjKbGKBzNIA2AIjlU6s1FEmYBJ_2Lm3rlX4hFW2JuQCco7OIFzEHXGHPuzhJJLopuCd8HLgAWGnFRMSdUgojy73aynDDWN3KE"
        ]
    },
    {
        id: 4,
        name: "Golden Hour",
        category: "scented",
        scent: "Warm & Citrus",
        mood: "relax",
        price: 42.00,
        rating: 4.7,
        reviews: 95,
        burnTime: "40+ hours",
        wax: "Coconut Soy Blend",
        topNote: "Blood Orange",
        heartNote: "Honey",
        baseNote: "Warm Amber",
        description: "Capture the magic of sunset in a vessel. Golden Hour blends blood orange and raw honey with a base of warm amber — creating a liquid light that bathes your space in the glow of infinite golden moments.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpmFMyvNWvIZzIWqycjC6Sp54lnVp78HOiqgL2kPa777qKlMFpkCMaqP-XPMOxMFRkVStQMcSaUVTnLmXJIYfC-MftiVGQykNWokRuKh1qPXQoiYL2KUsgxkS4t9zzQ7YK2sYA0tBSDnUqXbyrKzcGlePIX0T8WIZ0_mB32jBliN_VdliIj060DBWW-0RwAVL8OjOSuXMdQdBxHX1smFbSUp-zKYiLSSJ_11dhGrdlXMBRh-Fogrj9PMQ9WyhKW-B6egkGqRMn6ts",
        images: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDpmFMyvNWvIZzIWqycjC6Sp54lnVp78HOiqgL2kPa777qKlMFpkCMaqP-XPMOxMFRkVStQMcSaUVTnLmXJIYfC-MftiVGQykNWokRuKh1qPXQoiYL2KUsgxkS4t9zzQ7YK2sYA0tBSDnUqXbyrKzcGlePIX0T8WIZ0_mB32jBliN_VdliIj060DBWW-0RwAVL8OjOSuXMdQdBxHX1smFbSUp-zKYiLSSJ_11dhGrdlXMBRh-Fogrj9PMQ9WyhKW-B6egkGqRMn6ts",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA40N9aKF52kCrmphq8Klh3wH5qf0kq1zrbqy4ct1yUnx2dR6kE7QVxi40W-vZ9fLOwumED07BkydB0Lphm8I_aPzSmTXHnm7x-xB2aV_KD0UbCXZxmsHMPJHj96SgC1kQoYyLf2MWqCzR7Uorso0yoadUBWIDbpPboLVigITPnVZFbKnrauVykvsrvq4bK2kKOCl8YvJaTxJaUvaYFZ2MIVdtNam5sK_ZlAgpxMsPQ93Rs5PocYrFbzQ2M2qOSXhocuhy67EG95Mg",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDjFrysOabmab4buJbDCsnM_bx-PK7lWtYZZgdZNhjTNxfGkJoNXB_PxfxXRyJzV89PtH05VlFYx4Fck6tB3W_2OvmgQQn3RRpeWwbDwgM1yCdO1T9_kVNTmol8KCBUcaPtN0CIWseJbqkU-FrrVljPDZ55vBfM9VEh5qqkncdKvOdDYpnd6XRHtJxXdwA62BWCtOD5e4zvV2oPw--NNtSZW_tdcQDgJqTc-KuCpek2i86MafbcwsuQ8vIO1gZWFohMfOO11GLqdOk",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuB48pt6jeKm8nx5fYKt-ZFooyIfv3rw7oEUFvkkDy8rJwuNMlHiamzMlf5swUXFTP6iIuni4Smtua0PSf9zn5OR0z3TxHJC_ly-8lMHcPINBI3bejsKoo0LILIFTdnlZZttz9kfUlojXc5zBKwybXz-qTHb1Es-ipsMDOjdqO-rVZ7RD7739m72QoIEJpSsJA1pzH3XVRL3ONe2zvcADrZsJElt5BZ1-Xj58p_9wosrMpVNvagG_EeeWenIJ0Pug-hwccQBqXJWZes"
        ]
    },
    {
        id: 5,
        name: "Midnight Jasmine",
        category: "scented",
        scent: "Floral & Warm",
        mood: "romantic",
        price: 48.00,
        rating: 4.9,
        reviews: 124,
        burnTime: "45+ hours",
        wax: "Soy Wax Blend",
        topNote: "Jasmine",
        heartNote: "Vanilla",
        baseNote: "Sandalwood",
        description: "An intoxicating blend designed for the quiet hours. Our Midnight Jasmine candle captures the ethereal essence of moon-blooming petals, grounding them in the creamy warmth of vanilla and the ancient depth of sandalwood.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuALmdfMcxPNKsdJI5VhZpLMuZI8S3ICAf9xHDSwNJPDrDYsjZQDokoEQrn5mj28geKXjTnhW2YRaUjhDpMHLz7AJfJhLGB3ownL3i8_Ef_99WOuITK4R-lUZfDsY5XhkYNCZ62r81Oe1mWyaTcM0zin2w0fowHz52Q-v2nqnh26Qnjlhx45ZZ2NOCqh2hfmLcGXn49ygAYMIrFAYE427q5q1zyjmF44GbsK5rJloHrEdQfrivYOfVkEjBsf7DgJRD-wpwkjFU3badc",
        images: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuALmdfMcxPNKsdJI5VhZpLMuZI8S3ICAf9xHDSwNJPDrDYsjZQDokoEQrn5mj28geKXjTnhW2YRaUjhDpMHLz7AJfJhLGB3ownL3i8_Ef_99WOuITK4R-lUZfDsY5XhkYNCZ62r81Oe1mWyaTcM0zin2w0fowHz52Q-v2nqnh26Qnjlhx45ZZ2NOCqh2hfmLcGXn49ygAYMIrFAYE427q5q1zyjmF44GbsK5rJloHrEdQfrivYOfVkEjBsf7DgJRD-wpwkjFU3badc",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA40N9aKF52kCrmphq8Klh3wH5qf0kq1zrbqy4ct1yUnx2dR6kE7QVxi40W-vZ9fLOwumED07BkydB0Lphm8I_aPzSmTXHnm7x-xB2aV_KD0UbCXZxmsHMPJHj96SgC1kQoYyLf2MWqCzR7Uorso0yoadUBWIDbpPboLVigITPnVZFbKnrauVykvsrvq4bK2kKOCl8YvJaTxJaUvaYFZ2MIVdtNam5sK_ZlAgpxMsPQ93Rs5PocYrFbzQ2M2qOSXhocuhy67EG95Mg",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuB48pt6jeKm8nx5fYKt-ZFooyIfv3rw7oEUFvkkDy8rJwuNMlHiamzMlf5swUXFTP6iIuni4Smtua0PSf9zn5OR0z3TxHJC_ly-8lMHcPINBI3bejsKoo0LILIFTdnlZZttz9kfUlojXc5zBKwybXz-qTHb1Es-ipsMDOjdqO-rVZ7RD7739m72QoIEJpSsJA1pzH3XVRL3ONe2zvcADrZsJElt5BZ1-Xj58p_9wosrMpVNvagG_EeeWenIJ0Pug-hwccQBqXJWZes",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCUAKG1iO-PCPF05cD1SyMNULskqNASMmfcuj15O9gb8sgP8rw4fZKRWXvbmGCAUPsObFIz5HGPU8y1VyzXAO3UjgrxwvDoSYKUJAHgoVxgTBuV0O4Gy_gkW52oig-ZH3VwGw2M6zWFlhgYJEoOE9sLS9TaHtlRmcH0ZuwVqG4lEmmjKbGKBzNIA2AIjlU6s1FEmYBJ_2Lm3rlX4hFW2JuQCco7OIFzEHXGHPuzhJJLopuCd8HLgAWGnFRMSdUgojy73aynDDWN3KE"
        ]
    },
    {
        id: 6,
        name: "Velvet Oud",
        category: "scented",
        scent: "Woody & Rich",
        mood: "focus",
        price: 48.00,
        rating: 4.8,
        reviews: 78,
        burnTime: "50+ hours",
        wax: "Soy Wax Blend",
        topNote: "Oud",
        heartNote: "Rose",
        baseNote: "Leather",
        description: "An opulent journey through ancient trade routes. Velvet Oud marries the rare, intoxicating depth of oud wood with delicate rose petals and a whisper of worn leather — for those who appreciate the extraordinary.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1n7aQCqdzy2j8olAMdVO-k8bsB3qxpNU_bagFLNMlVV4nEQsos3jHbzc7qJcSCQc7m1yjk25ajtgzRHRspImw3e0POwFoGGRqchdZdKrXNXiJra6Ss5pq_Gmfhg9Y8sAvSs-3KhSxuA12PVdMZXwuNTjRvpa0i6_mW3LsydiBwcjO9ZwyhpCABRKfgbZn6brUWP5sIxnTuXioaVezqoo76DLXWUqWMBQALWxluqgC-Q3zE2KEcVCUhKY9Alc3_v8_nJNaI29ehD4",
        images: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA1n7aQCqdzy2j8olAMdVO-k8bsB3qxpNU_bagFLNMlVV4nEQsos3jHbzc7qJcSCQc7m1yjk25ajtgzRHRspImw3e0POwFoGGRqchdZdKrXNXiJra6Ss5pq_Gmfhg9Y8sAvSs-3KhSxuA12PVdMZXwuNTjRvpa0i6_mW3LsydiBwcjO9ZwyhpCABRKfgbZn6brUWP5sIxnTuXioaVezqoo76DLXWUqWMBQALWxluqgC-Q3zE2KEcVCUhKY9Alc3_v8_nJNaI29ehD4",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA40N9aKF52kCrmphq8Klh3wH5qf0kq1zrbqy4ct1yUnx2dR6kE7QVxi40W-vZ9fLOwumED07BkydB0Lphm8I_aPzSmTXHnm7x-xB2aV_KD0UbCXZxmsHMPJHj96SgC1kQoYyLf2MWqCzR7Uorso0yoadUBWIDbpPboLVigITPnVZFbKnrauVykvsrvq4bK2kKOCl8YvJaTxJaUvaYFZ2MIVdtNam5sK_ZlAgpxMsPQ93Rs5PocYrFbzQ2M2qOSXhocuhy67EG95Mg",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCUAKG1iO-PCPF05cD1SyMNULskqNASMmfcuj15O9gb8sgP8rw4fZKRWXvbmGCAUPsObFIz5HGPU8y1VyzXAO3UjgrxwvDoSYKUJAHgoVxgTBuV0O4Gy_gkW52oig-ZH3VwGw2M6zWFlhgYJEoOE9sLS9TaHtlRmcH0ZuwVqG4lEmmjKbGKBzNIA2AIjlU6s1FEmYBJ_2Lm3rlX4hFW2JuQCco7OIFzEHXGHPuzhJJLopuCd8HLgAWGnFRMSdUgojy73aynDDWN3KE",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDjFrysOabmab4buJbDCsnM_bx-PK7lWtYZZgdZNhjTNxfGkJoNXB_PxfxXRyJzV89PtH05VlFYx4Fck6tB3W_2OvmgQQn3RRpeWwbDwgM1yCdO1T9_kVNTmol8KCBUcaPtN0CIWseJbqkU-FrrVljPDZ55vBfM9VEh5qqkncdKvOdDYpnd6XRHtJxXdwA62BWCtOD5e4zvV2oPw--NNtSZW_tdcQDgJqTc-KuCpek2i86MafbcwsuQ8vIO1gZWFohMfOO11GLqdOk"
        ]
    },
    {
        id: 7,
        name: "Spice Market",
        category: "scented",
        scent: "Warm & Spicy",
        mood: "nostalgia",
        price: 48.00,
        rating: 4.7,
        reviews: 82,
        burnTime: "45+ hours",
        wax: "Soy Wax Blend",
        topNote: "Cinnamon",
        heartNote: "Cardamom",
        baseNote: "Vanilla Bean",
        description: "Transport yourself to the vibrant spice markets of Marrakech. Layers of cinnamon bark and crushed cardamom melt into a rich vanilla bean base — an aromatic tapestry of warmth and wonder.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsIAqmSvcQ6vVE9ZhdCU3kVW59-U6U4bbonGrUFe_1uO2pz4UZeMiZbM7njn5sMbNXWtU479Cg0AcutFUiDyx4mMNBbPWAjB5iW-FOyYP0baCuOQBrFtRdeOUpr7FuF4xPgWAalIDCRQMLwjY8lNratYA9j9Tt-93P4SW2weGm5RPvFx3BE4Kp-et1Us_luDn9-PMHaxPHrL0KH27xt3Jnqw3exj5OY_YGL9c9hJ5c6LGjTsWAhkUJnXiWz_9bryFWSusFwfesaec",
        images: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAsIAqmSvcQ6vVE9ZhdCU3kVW59-U6U4bbonGrUFe_1uO2pz4UZeMiZbM7njn5sMbNXWtU479Cg0AcutFUiDyx4mMNBbPWAjB5iW-FOyYP0baCuOQBrFtRdeOUpr7FuF4xPgWAalIDCRQMLwjY8lNratYA9j9Tt-93P4SW2weGm5RPvFx3BE4Kp-et1Us_luDn9-PMHaxPHrL0KH27xt3Jnqw3exj5OY_YGL9c9hJ5c6LGjTsWAhkUJnXiWz_9bryFWSusFwfesaec",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA40N9aKF52kCrmphq8Klh3wH5qf0kq1zrbqy4ct1yUnx2dR6kE7QVxi40W-vZ9fLOwumED07BkydB0Lphm8I_aPzSmTXHnm7x-xB2aV_KD0UbCXZxmsHMPJHj96SgC1kQoYyLf2MWqCzR7Uorso0yoadUBWIDbpPboLVigITPnVZFbKnrauVykvsrvq4bK2kKOCl8YvJaTxJaUvaYFZ2MIVdtNam5sK_ZlAgpxMsPQ93Rs5PocYrFbzQ2M2qOSXhocuhy67EG95Mg",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuB48pt6jeKm8nx5fYKt-ZFooyIfv3rw7oEUFvkkDy8rJwuNMlHiamzMlf5swUXFTP6iIuni4Smtua0PSf9zn5OR0z3TxHJC_ly-8lMHcPINBI3bejsKoo0LILIFTdnlZZttz9kfUlojXc5zBKwybXz-qTHb1Es-ipsMDOjdqO-rVZ7RD7739m72QoIEJpSsJA1pzH3XVRL3ONe2zvcADrZsJElt5BZ1-Xj58p_9wosrMpVNvagG_EeeWenIJ0Pug-hwccQBqXJWZes",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDjFrysOabmab4buJbDCsnM_bx-PK7lWtYZZgdZNhjTNxfGkJoNXB_PxfxXRyJzV89PtH05VlFYx4Fck6tB3W_2OvmgQQn3RRpeWwbDwgM1yCdO1T9_kVNTmol8KCBUcaPtN0CIWseJbqkU-FrrVljPDZ55vBfM9VEh5qqkncdKvOdDYpnd6XRHtJxXdwA62BWCtOD5e4zvV2oPw--NNtSZW_tdcQDgJqTc-KuCpek2i86MafbcwsuQ8vIO1gZWFohMfOO11GLqdOk"
        ]
    },
    {
        id: 8,
        name: "Serene Gardens",
        category: "decorative",
        scent: "Herbal & Green",
        mood: "relax",
        price: 52.00,
        rating: 4.5,
        reviews: 45,
        burnTime: "55+ hours",
        wax: "Beeswax Blend",
        topNote: "Lavender",
        heartNote: "Chamomile",
        baseNote: "White Tea",
        description: "A sculptural vessel inspired by Japanese zen gardens. Serene Gardens combines calming lavender with gentle chamomile, grounded in the delicate purity of white tea — designed as much for display as for burning.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7enpz3xzViiu17Uf1bbectS1HXfHM8eR3AGViAqu-ke-b9dCzyinBx5HtQQ2--JR07RciFn_g30CyZA1l65f8bgB0lwTSAAqQMWRSlxlfvzS13nt_XjTXW2GBwe15_8yCy4gXyUP75jywRHLI0A4Wj7VHfb6-JRlNTQNJ24BhphzBy3_9WV3DZ6-EdVDefTnenniBrv2m5RiPvYfQd0a6X9PIdi2jBCpgAXL5S9_U_Q5KPll4J_GZ1q2iQg4O4ZifeWcwE9B5kw0",
        images: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuD7enpz3xzViiu17Uf1bbectS1HXfHM8eR3AGViAqu-ke-b9dCzyinBx5HtQQ2--JR07RciFn_g30CyZA1l65f8bgB0lwTSAAqQMWRSlxlfvzS13nt_XjTXW2GBwe15_8yCy4gXyUP75jywRHLI0A4Wj7VHfb6-JRlNTQNJ24BhphzBy3_9WV3DZ6-EdVDefTnenniBrv2m5RiPvYfQd0a6X9PIdi2jBCpgAXL5S9_U_Q5KPll4J_GZ1q2iQg4O4ZifeWcwE9B5kw0",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA40N9aKF52kCrmphq8Klh3wH5qf0kq1zrbqy4ct1yUnx2dR6kE7QVxi40W-vZ9fLOwumED07BkydB0Lphm8I_aPzSmTXHnm7x-xB2aV_KD0UbCXZxmsHMPJHj96SgC1kQoYyLf2MWqCzR7Uorso0yoadUBWIDbpPboLVigITPnVZFbKnrauVykvsrvq4bK2kKOCl8YvJaTxJaUvaYFZ2MIVdtNam5sK_ZlAgpxMsPQ93Rs5PocYrFbzQ2M2qOSXhocuhy67EG95Mg",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCUAKG1iO-PCPF05cD1SyMNULskqNASMmfcuj15O9gb8sgP8rw4fZKRWXvbmGCAUPsObFIz5HGPU8y1VyzXAO3UjgrxwvDoSYKUJAHgoVxgTBuV0O4Gy_gkW52oig-ZH3VwGw2M6zWFlhgYJEoOE9sLS9TaHtlRmcH0ZuwVqG4lEmmjKbGKBzNIA2AIjlU6s1FEmYBJ_2Lm3rlX4hFW2JuQCco7OIFzEHXGHPuzhJJLopuCd8HLgAWGnFRMSdUgojy73aynDDWN3KE",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDjFrysOabmab4buJbDCsnM_bx-PK7lWtYZZgdZNhjTNxfGkJoNXB_PxfxXRyJzV89PtH05VlFYx4Fck6tB3W_2OvmgQQn3RRpeWwbDwgM1yCdO1T9_kVNTmol8KCBUcaPtN0CIWseJbqkU-FrrVljPDZ55vBfM9VEh5qqkncdKvOdDYpnd6XRHtJxXdwA62BWCtOD5e4zvV2oPw--NNtSZW_tdcQDgJqTc-KuCpek2i86MafbcwsuQ8vIO1gZWFohMfOO11GLqdOk"
        ]
    },
    {
        id: 9,
        name: "The Gifting Trio",
        category: "gift",
        scent: "Assorted",
        mood: "nostalgia",
        price: 98.00,
        rating: 5.0,
        reviews: 156,
        burnTime: "3 × 25+ hours",
        wax: "Mixed Premium",
        topNote: "Various",
        heartNote: "Various",
        baseNote: "Various",
        description: "Our most beloved trio, thoughtfully curated and packaged in our signature gift box. Features miniature vessels of Velvet Ember, Morning Mist, and Midnight Jasmine — perfect for giving (or keeping).",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBr6Ee_I5BRza-2nRYGinP54H-1Lg7VdJNSHPPVb3KR8MIZTIjRciyMOl8gTA0hbSLwFfExvgPjbWEs_DQWsngAYo0Deig65ujVpVVIZqDh3cG6NjuMbUQASsmVLbEWZ3aonQkYG4JKb61eEfXBrxFz4GD26ks0bHBwSsWErNFC2lh_lJ8_Ixu96IoK-iiLxZawrk3gtzrvX8gNxqffMJ1h4fFyxuIwI5bUE8GiTESQbEYDDi08x5dCRb3rZLxT-Ma8UTqGNXsFau0",
        images: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBr6Ee_I5BRza-2nRYGinP54H-1Lg7VdJNSHPPVb3KR8MIZTIjRciyMOl8gTA0hbSLwFfExvgPjbWEs_DQWsngAYo0Deig65ujVpVVIZqDh3cG6NjuMbUQASsmVLbEWZ3aonQkYG4JKb61eEfXBrxFz4GD26ks0bHBwSsWErNFC2lh_lJ8_Ixu96IoK-iiLxZawrk3gtzrvX8gNxqffMJ1h4fFyxuIwI5bUE8GiTESQbEYDDi08x5dCRb3rZLxT-Ma8UTqGNXsFau0",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA40N9aKF52kCrmphq8Klh3wH5qf0kq1zrbqy4ct1yUnx2dR6kE7QVxi40W-vZ9fLOwumED07BkydB0Lphm8I_aPzSmTXHnm7x-xB2aV_KD0UbCXZxmsHMPJHj96SgC1kQoYyLf2MWqCzR7Uorso0yoadUBWIDbpPboLVigITPnVZFbKnrauVykvsrvq4bK2kKOCl8YvJaTxJaUvaYFZ2MIVdtNam5sK_ZlAgpxMsPQ93Rs5PocYrFbzQ2M2qOSXhocuhy67EG95Mg",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuB48pt6jeKm8nx5fYKt-ZFooyIfv3rw7oEUFvkkDy8rJwuNMlHiamzMlf5swUXFTP6iIuni4Smtua0PSf9zn5OR0z3TxHJC_ly-8lMHcPINBI3bejsKoo0LILIFTdnlZZttz9kfUlojXc5zBKwybXz-qTHb1Es-ipsMDOjdqO-rVZ7RD7739m72QoIEJpSsJA1pzH3XVRL3ONe2zvcADrZsJElt5BZ1-Xj58p_9wosrMpVNvagG_EeeWenIJ0Pug-hwccQBqXJWZes",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDjFrysOabmab4buJbDCsnM_bx-PK7lWtYZZgdZNhjTNxfGkJoNXB_PxfxXRyJzV89PtH05VlFYx4Fck6tB3W_2OvmgQQn3RRpeWwbDwgM1yCdO1T9_kVNTmol8KCBUcaPtN0CIWseJbqkU-FrrVljPDZ55vBfM9VEh5qqkncdKvOdDYpnd6XRHtJxXdwA62BWCtOD5e4zvV2oPw--NNtSZW_tdcQDgJqTc-KuCpek2i86MafbcwsuQ8vIO1gZWFohMfOO11GLqdOk"
        ]
    }
];

// If running in Node.js (backend), export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PRODUCTS;
}

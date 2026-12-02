/**
 * Shared Door Hardware catalog data used by door-hardware.html, product.html, and search.js.
 */
window.FINISH_NAMES = {
    SC: 'Satin Chrome',
    SB: 'Satin Brass',
    PN: 'Polished Nickel',
    PC: 'Polished Chrome',
    PB: 'Polished Brass',
    EB: 'Electro Brass',
    CP: 'Chrome Plate',
    MB: 'Matte Black',
    MBL: 'Matte Black',
    'PVD-MBL': 'PVD Matte Black',
    'RG-PVD': 'Rose Gold PVD',
    AB: 'Antique Brass',
    ABZ: 'Antique Bronze',
    DBZ: 'Dark Bronze',
    MAB: 'Matt Antique Brass',
    UBZ: 'Urban Bronze',
    BN: 'Brushed Nickel',
    SN: 'Satin Nickel',
    GM: 'Gun Metal',
    SS: 'Satin Stainless Steel',
    'SC-CP': 'Satin Chrome / Chrome Plate',
    'PN-SN': 'Polished Nickel / Satin Nickel',
    'CP-MBL': 'Chrome Plate / Matte Black',
    'SC-BLK': 'Satin Chrome / Black',
    'SB-BLK': 'Satin Brass / Black',
    'PN-BLK': 'Polished Nickel / Black',
    'PC-BLK': 'Polished Chrome / Black',
    'PB-BLK': 'Polished Brass / Black',
    'SC-WHT': 'Satin Chrome / White',
    'SB-WHT': 'Satin Brass / White',
    'PN-WHT': 'Polished Nickel / White',
    'PC-WHT': 'Polished Chrome / White',
    'PB-WHT': 'Polished Brass / White',
    'BLK-WHT': 'Matte Black / White'
};

window.DOOR_SUBCATEGORIES = [
    {
        id: 'lever-on-rose',
        name: 'Lever on Rose',
        description: 'Precision-crafted solid brass lever handles mounted on architectural roses.',
        image: 'Products/MH-1002/SB.jpg'
    },
    {
        id: 'lever-on-backplate',
        name: 'Lever on Backplate',
        description: 'Classic and contemporary lever handles on lock, latch, and euro profile backplates.',
        image: 'Products/Lever on Backplate/MH-1043/SC.jpg'
    },
    {
        id: 'pull-handles',
        name: 'Pull Handles',
        description: 'Architectural pull handles for residential entryways and commercial doors.',
        image: null
    },
    {
        id: 'sliding-door',
        name: 'Sliding Door',
        description: 'Flush pulls, edge pulls, and locking hardware engineered for sliding doors.',
        image: null
    },
    {
        id: 'mortice-knob',
        name: 'Mortice Knob',
        description: 'Balanced solid brass mortice door knobs with smooth sprung rose mechanisms.',
        image: null
    },
    {
        id: 'center-door-knob',
        name: 'Center Door Knob',
        description: 'Statement center door knobs designed for grand entrance doors.',
        image: null
    },
    {
        id: 'door-packs',
        name: 'Door Packs',
        description: 'Complete coordinated door hardware sets with handles, hinges, and latches.',
        image: null
    }
];

window.CABINET_SUBCATEGORIES = [
    {
        id: 'cupboard-knobs',
        name: 'Cupboard Knobs',
        description: 'Architectural solid brass and metal knobs crafted for cabinets, drawers, and joinery.',
        image: null
    },
    {
        id: 'cupboard-handles',
        name: 'Cupboard Handles',
        description: 'Precision-machined cupboard handles in contemporary, knurled, and classic profiles.',
        image: null
    },
    {
        id: 'cupboard-pulls',
        name: 'Cupboard Pulls',
        description: 'Sleek bar pulls, flush pulls, and edge pulls designed for kitchens and wardrobes.',
        image: null
    },
    {
        id: 'backplates',
        name: 'Backplates',
        description: 'Coordinated decorative backplates to elevate cabinet knobs and handles.',
        image: null
    },
    {
        id: 'cabinet-accessories',
        name: 'Cabinet Accessories',
        description: 'Matching catches, latches, bolts, and finishing accessories for fine cabinetry.',
        image: null
    }
];

window.CABINET_PRODUCTS = [];

const DEFAULT_DESC = 'Solid brass door hardware, precision-crafted and hand-finished for enduring quality.';
const CLASSIC_FINISHES = ['SC', 'SB', 'PN', 'PC', 'PB', 'PVD-MBL'];
const STANDARD_ROSE_FINISHES = ['SC', 'PC', 'AB', 'MBL'];
const SEVEN_ROSE_FINISHES = ['SC', 'SN', 'PN', 'PC', 'PB', 'AB', 'MBL'];
const ARCH_BRONZE_FINISHES = ['SB', 'PB', 'BN', 'MAB', 'ABZ', 'UBZ'];
const BACKPLATE_EB_FINISHES = ['SC', 'PC', 'EB'];

function mhProduct(id, finishes, defaultFinish, finishFiles, category, folder, details) {
    const resolvedFinishes = finishes || CLASSIC_FINISHES;
    return {
        id,
        category: category || 'lever-on-rose',
        name: 'Door Handle ' + id,
        code: id,
        folder: folder || id,
        ext: '.jpg',
        finishes: resolvedFinishes,
        defaultFinish: defaultFinish || resolvedFinishes[0],
        finishFiles: finishFiles || null,
        desc: DEFAULT_DESC,
        ...(details || {})
    };
}

function backplateProduct(id, finishes) {
    return mhProduct(
        id,
        finishes || STANDARD_ROSE_FINISHES,
        'SC',
        null,
        'lever-on-backplate',
        'Lever on Backplate/' + id
    );
}

const BACKPLATE_STANDARD_IDS = [
    'MH-1043', 'MH-1044', 'MH-1045', 'MH-1046',
    'MH-1047', 'MH-1048', 'MH-1049', 'MH-1050',
    'MH-1075', 'MH-1076', 'MH-1077', 'MH-1078',
    'MH-1080', 'MH-1081', 'MH-1082', 'MH-1083'
];
const BACKPLATE_EB_PREFIX_IDS = [
    'MH-1084', 'MH-1085', 'MH-1086', 'MH-1087',
    'MH-1088', 'MH-1089', 'MH-1090', 'MH-1091',
    'MH-1092', 'MH-1093', 'MH-1094', 'MH-1095',
    'MH-1096', 'MH-1097'
];
const BACKPLATE_EB_SUFFIX_IDS = ['MH-1099', 'MH-1100', 'MH-1101'];

window.DOOR_PRODUCTS = [
    mhProduct('MH-1001', ['SB', 'CP', 'MAB', 'MBL'], 'SB', null, null, null, {
        desc: '',
        material: 'Brass',
        specs: [
            { label: 'Type', value: 'Lever On Round Rose' },
            { label: 'Rose Size', value: '50mm dia. × 11mm Height' },
            { label: 'Door Thickness', value: '35-54mm' }
        ],
        features: [
            'Sprung Lever on Round Rose',
            'Concealed fixing',
            'Suitable for 35-54mm door thickness',
            'Installation fixings included',
            'Available in multiple finishes',
            'Customised packaging',
            'Made from premium quality brass.'
        ]
    }),
    mhProduct('MH-1002', ARCH_BRONZE_FINISHES, 'SB'),
    mhProduct('MH-1003', ['SB', 'PB', 'PC', 'SN', 'AB', 'MBL'], 'SB'),
    mhProduct('MH-1004', ['SB', 'MB', 'GM', 'MAB', 'UBZ'], 'SB'),
    mhProduct('MH-1005', ARCH_BRONZE_FINISHES, 'SB'),
    mhProduct('MH-1006', ['CP', 'MAB', 'MBL', 'RG-PVD'], 'CP'),
    mhProduct('MH-1007', ['SB', 'SS', 'MAB', 'UBZ'], 'SB'),
    mhProduct('MH-1008', ARCH_BRONZE_FINISHES, 'SB'),
    mhProduct('MH-1009', ARCH_BRONZE_FINISHES, 'SB'),
    mhProduct('MH-1010', ['SB', 'PB', 'BN', 'MB', 'MAB', 'ABZ', 'UBZ'], 'SB'),
    mhProduct('MH-1011', ['SC', 'SB', 'PC', 'PB', 'DBZ', 'MBL'], 'SC'),
    mhProduct('MH-1012', ['SN'], 'SN'),
    mhProduct('MH-1013', ['PN', 'PC', 'PB', 'DBZ', 'MBL'], 'PN'),
    mhProduct('MH-1015', ['SC', 'SN', 'PC', 'PB', 'DBZ', 'MBL'], 'SC'),
    mhProduct('MH-1020', ['SB', 'PB', 'MB', 'MAB', 'ABZ', 'UBZ'], 'SB'),
    mhProduct('MH-1022'),
    mhProduct('MH-1023'),
    mhProduct('MH-1024'),
    mhProduct('MH-1025'),
    mhProduct('MH-1026'),
    mhProduct('MH-1027'),
    mhProduct(
        'MH-1028',
        [
            'SC-BLK', 'SB-BLK', 'PN-BLK', 'PC-BLK', 'PB-BLK', 'PVD-MBL',
            'SC-WHT', 'SB-WHT', 'PN-WHT', 'PC-WHT', 'PB-WHT', 'BLK-WHT'
        ],
        'SC-BLK',
        {
            'SC-WHT': 'White/SC-WHT.jpg',
            'SB-WHT': 'White/SB-WHT.jpg',
            'PN-WHT': 'White/PN-WHT.jpg',
            'PC-WHT': 'White/PC_WHT.jpg',
            'PB-WHT': 'White/PB-WHT.jpg',
            'BLK-WHT': 'White/BLK-WHT.jpg'
        }
    ),
    mhProduct('MH-1029'),
    mhProduct('MH-1030'),
    mhProduct('MH-1031'),
    mhProduct('MH-1032'),
    mhProduct('MH-1033'),
    mhProduct('MH-1034'),
    mhProduct('MH-1035'),
    mhProduct('MH-1037', STANDARD_ROSE_FINISHES, 'SC'),
    mhProduct('MH-1038', ['AB'], 'AB'),
    mhProduct('MH-1041', STANDARD_ROSE_FINISHES, 'SC'),
    mhProduct('MH-1042', ['SC-CP', 'AB', 'MBL'], 'SC-CP'),
    mhProduct('MH-1051', SEVEN_ROSE_FINISHES, 'SC'),
    mhProduct('MH-1052', SEVEN_ROSE_FINISHES, 'SC'),
    mhProduct('MH-1053', ['SC-CP', 'PN-SN', 'CP-MBL', 'MBL'], 'SC-CP', {
        'SC-CP': 'SC_CP.jpg',
        'PN-SN': 'PN_SN.jpg'
    }),
    mhProduct('MH-1054', ['SC-CP', 'PN', 'PC', 'AB', 'MBL'], 'SC-CP', {
        'SC-CP': 'SCCP.jpg'
    }),
    mhProduct('MH-1055', SEVEN_ROSE_FINISHES, 'SC'),
    mhProduct('MH-1057', ['SC', 'SC-CP', 'PN-SN', 'PC', 'AB', 'MBL'], 'SC', {
        'SC-CP': 'SC_CP.jpg',
        'PN-SN': 'PN_SN.jpg'
    }),
    mhProduct('MH-1062', ['SC', 'PN', 'PC', 'AB', 'MBL'], 'SC'),
    mhProduct('MH-1068', ['SC-CP', 'AB', 'MBL'], 'SC-CP', {
        'SC-CP': 'SC_CP.jpg'
    }),
    mhProduct('MH-1069', ['SC-CP', 'PN-SN'], 'SC-CP', {
        'SC-CP': 'SC_CP.jpg',
        'PN-SN': 'PN_SN.jpg'
    }),
    mhProduct('MH-1071', ['SC-CP'], 'SC-CP', {
        'SC-CP': 'SC_CP.jpg'
    }),
    mhProduct('MH-1073', STANDARD_ROSE_FINISHES, 'SC'),
    mhProduct('MH-1074', STANDARD_ROSE_FINISHES, 'SC'),
    mhProduct('MH-1079', STANDARD_ROSE_FINISHES, 'SC'),
    ...BACKPLATE_STANDARD_IDS.map(id => backplateProduct(id)),
    ...BACKPLATE_EB_PREFIX_IDS.map(id => backplateProduct(id, BACKPLATE_EB_FINISHES)),
    backplateProduct('MH-1098', ['SC', 'PC', 'SB']),
    ...BACKPLATE_EB_SUFFIX_IDS.map(id => backplateProduct(id, BACKPLATE_EB_FINISHES))
];

/**
 * Returns the relative image path for a given product and finish code.
 */
window.getProductImage = function (product, finish) {
    if (product.finishFiles && product.finishFiles[finish]) {
        return 'Products/' + product.folder + '/' + product.finishFiles[finish];
    }
    return 'Products/' + product.folder + '/' + finish + product.ext;
};

/**
 * Shared catalog data used by door-hardware.html, cabinet-hardware.html, general-hardware.html, product.html, and search.js.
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
    'PVD-PB': 'PVD Polished Brass',
    'RG-PVD': 'Rose Gold PVD',
    AB: 'Antique Brass',
    AN: 'Antique Nickel',
    RAB: 'Raw Antique Brass',
    UAB: 'Unlacquered Antique Brass',
    ULB: 'Unlacquered Brass',
    BL: 'Matte Black',
    VI: 'Vintage Iron',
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
        name: 'Mortice Knobs',
        description: 'Balanced solid brass mortice door knobs with smooth sprung rose mechanisms.',
        image: 'Products/Mortice Knob/03_Mortice Knobs/MK-1001/PB.jpg'
    },
    {
        id: 'center-door-knob',
        name: 'Center Door Knobs',
        description: 'Statement center door knobs designed for grand entrance doors.',
        image: 'Products/Center Door knob/04_Center Door knob/CDK-1001/PB.jpg'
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
        image: 'Products/Cupboard Knob/05_Cabinet Knob/CK-1001-32/SB.jpg'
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
        image: 'Products/Cupboard Pulls/CP-1001/SB.jpg'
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

window.GENERAL_SUBCATEGORIES = [
    {
        id: 'cabin-hooks',
        name: 'Cabin Hooks',
        description: 'Traditional solid brass and vintage iron hat, coat, robe, and cabin hooks.',
        image: 'Products/Cabin Hooks/Cabin Hooks/HK-1001/SB.jpg'
    },
    {
        id: 'escutcheons',
        name: 'Escutcheons',
        description: 'Architectural euro profile, standard keyhole, oval cylinder, and cylinder ring escutcheons.',
        image: 'Products/Escutcheons/Escutcheons/ESC-1001/SB.jpg'
    }
];

const CABIN_HOOK_DESC = 'Solid brass and vintage iron architectural hook, precision-crafted and hand-finished for enduring quality.';
const ESCUTCHEON_DESC = 'Architectural keyhole and cylinder escutcheon, precision-crafted and hand-finished for enduring quality.';
const HK_TEN_FINISHES = ['SB', 'SC', 'PB', 'PC', 'PN', 'SN', 'RAB', 'DBZ', 'BL', 'VI'];
const ESC_NINE_FINISHES = ['SB', 'SC', 'PB', 'PC', 'PN', 'SN', 'RAB', 'DBZ', 'BL'];
const ESC_SIX_FINISHES = ['SB', 'SC', 'PB', 'PC', 'PN', 'BL'];

function cabinHook(id, finishes, defaultFinish, details) {
    return {
        ...catalogProduct(
            id,
            finishes || HK_TEN_FINISHES,
            defaultFinish || 'SB',
            'cabin-hooks',
            'Cabin Hooks/Cabin Hooks/' + id,
            'Cabin Hook',
            CABIN_HOOK_DESC
        ),
        ...(details || {})
    };
}

function escutcheon(id, finishes, defaultFinish, folder, details) {
    return {
        ...catalogProduct(
            id,
            finishes,
            defaultFinish || 'SB',
            'escutcheons',
            'Escutcheons/Escutcheons/' + (folder || id),
            'Escutcheon',
            ESCUTCHEON_DESC
        ),
        application: 'Doors & Locks',
        ...(details || {})
    };
}

function escutcheonSeries(baseId, sizes, style, defaultFinishes, material) {
    return sizes.map((size, index) => escutcheon(
        baseId + '-' + size,
        ESC_SIX_FINISHES,
        defaultFinishes[index % defaultFinishes.length],
        baseId + '/' + size + 'MM',
        {
            material: material || 'Solid Brass',
            specs: [
                { label: 'Style', value: style },
                { label: 'Depth / Size', value: size + 'mm' }
            ]
        }
    ));
}

window.GENERAL_PRODUCTS = [
    cabinHook('HK-1001', HK_TEN_FINISHES, 'SB', {
        material: 'Solid Brass / Mild Steel (VI)',
        application: 'Doors, Walls & Joinery',
        specs: [
            { label: 'Style', value: 'Traditional Victorian Hat & Coat Hook' }
        ]
    }),
    cabinHook('HK-1002', HK_TEN_FINISHES, 'DBZ', {
        material: 'Solid Brass / Mild Steel (VI)',
        application: 'Doors, Walls & Joinery',
        specs: [
            { label: 'Style', value: 'Victorian Double Robe Hook' }
        ]
    }),
    cabinHook('HK-1003', HK_TEN_FINISHES, 'RAB', {
        material: 'Solid Brass / Mild Steel (VI)',
        application: 'Doors, Walls & Joinery',
        specs: [
            { label: 'Style', value: 'Victorian Single Robe Hook' }
        ]
    }),
    escutcheon('ESC-1001', ESC_NINE_FINISHES, 'SB', null, {
        material: 'Solid Brass',
        specs: [{ label: 'Style', value: 'Round Euro Profile Escutcheon' }]
    }),
    escutcheon('ESC-1002', ESC_NINE_FINISHES, 'DBZ', null, {
        material: 'Solid Brass',
        specs: [{ label: 'Style', value: 'Round Standard Keyhole Escutcheon' }]
    }),
    escutcheon('ESC-1003', ESC_NINE_FINISHES, 'BL', null, {
        material: 'Zinc',
        specs: [
            { label: 'Style', value: 'Euro Profile Escutcheon' },
            { label: 'Diameter', value: '52mm' }
        ]
    }),
    escutcheon('ESC-1004', ESC_NINE_FINISHES, 'SC', null, {
        material: 'Zinc',
        specs: [
            { label: 'Style', value: 'Standard Profile Escutcheon' },
            { label: 'Diameter', value: '52mm' }
        ]
    }),
    escutcheon('ESC-1017', ESC_SIX_FINISHES, 'PB', null, {
        material: 'Solid Brass',
        specs: [{ label: 'Style', value: 'Key Plate Escutcheon (2991E)' }]
    }),
    escutcheon('ESC-1020', ESC_SIX_FINISHES, 'PN', null, {
        material: 'Solid Brass',
        specs: [{ label: 'Style', value: 'Blind Cover Escutcheon (5966 Inside)' }]
    }),
    escutcheon('ESC-1021', ESC_SIX_FINISHES, 'PC', null, {
        material: 'Solid Brass',
        specs: [
            { label: 'Style', value: 'Button Keyhole Escutcheon (7562)' },
            { label: 'Depth / Size', value: '9mm' }
        ]
    }),
    ...escutcheonSeries('ESC-1022', [6, 9, 12, 15, 18, 21], 'Oval Cylinder Escutcheon — Outside (5968)', ['SB', 'SC', 'PB', 'PC', 'PN', 'BL']),
    ...escutcheonSeries('ESC-1023', [6, 9, 12, 15, 18, 21], 'Oval Cylinder Escutcheon — Inside (5968)', ['SC', 'PB', 'PC', 'PN', 'BL', 'SB']),
    ...escutcheonSeries('ESC-1024', [13, 16, 19], 'Cylinder Ring (5970)', ['PB', 'SB', 'BL']),
    ...escutcheonSeries('ESC-1025', [6, 8, 11, 13, 16, 18, 21], 'Double Cylinder Ring', ['SB', 'SC', 'PB', 'PC', 'PN', 'BL', 'SB'])
];

const CUPBOARD_DESC = 'Solid brass cupboard knob, precision-crafted and hand-finished for enduring quality.';
const CUPBOARD_PULL_DESC = 'Solid brass cupboard pull, precision-crafted and hand-finished for enduring quality.';
const CK_NINE_FINISHES = ['SB', 'SC', 'PC', 'PN', 'SN', 'RAB', 'ULB', 'DBZ', 'BL'];
const CK_CLASSIC_FINISHES = ['SB', 'SC', 'PB', 'PC', 'PN', 'SN', 'AB', 'BL'];
const CK_RAB_EIGHT_FINISHES = ['SB', 'SC', 'PB', 'PC', 'PN', 'SN', 'RAB', 'BL'];
const CK_SIX_FINISHES = ['SB', 'PC', 'PN', 'SN', 'RAB', 'BL'];
const CP_TEN_FINISHES = ['SB', 'SC', 'PB', 'PC', 'PN', 'SN', 'RAB', 'UAB', 'DBZ', 'BL'];

function catalogProduct(id, finishes, defaultFinish, category, folder, namePrefix, desc) {
    return {
        id,
        category,
        name: namePrefix + ' ' + id,
        code: id,
        folder,
        ext: '.jpg',
        finishes,
        defaultFinish: defaultFinish || finishes[0],
        finishFiles: null,
        desc
    };
}

function cupboardKnob(id, finishes, defaultFinish) {
    return catalogProduct(
        id,
        finishes,
        defaultFinish || 'SB',
        'cupboard-knobs',
        'Cupboard Knob/05_Cabinet Knob/' + id,
        'Cupboard Knob',
        CUPBOARD_DESC
    );
}

function cupboardPull(id, finishes, defaultFinish, details) {
    return {
        ...catalogProduct(
            id,
            finishes,
            defaultFinish || 'SB',
            'cupboard-pulls',
            'Cupboard Pulls/' + id,
            'Cupboard Pull',
            CUPBOARD_PULL_DESC
        ),
        ...(details || {})
    };
}

window.CABINET_PRODUCTS = [
    cupboardKnob('CK-1001-32', CK_NINE_FINISHES, 'SB'),
    cupboardKnob('CK-1001-38', CK_NINE_FINISHES, 'SB'),
    cupboardKnob('CK-1002-32', CK_NINE_FINISHES, 'DBZ'),
    cupboardKnob('CK-1002-38', CK_NINE_FINISHES, 'DBZ'),
    cupboardKnob('CK-1003-29', CK_CLASSIC_FINISHES, 'PC'),
    cupboardKnob('CK-1003-35', CK_CLASSIC_FINISHES, 'PC'),
    cupboardKnob('CK-1004-30', CK_CLASSIC_FINISHES, 'AB'),
    cupboardKnob('CK-1004-35', CK_CLASSIC_FINISHES, 'AB'),
    cupboardKnob('CK-1005-33', CK_SIX_FINISHES, 'BL'),
    cupboardKnob('CK-1005-40', CK_SIX_FINISHES, 'BL'),
    cupboardKnob('CK-1009-32', CK_CLASSIC_FINISHES, 'SN'),
    cupboardKnob('CK-1009-38', CK_CLASSIC_FINISHES, 'SN'),
    cupboardKnob('CK-1010-32', CK_RAB_EIGHT_FINISHES, 'RAB'),
    cupboardKnob('CK-1010-38', CK_RAB_EIGHT_FINISHES, 'RAB'),
    cupboardKnob('CK-1011', CK_SIX_FINISHES, 'PN'),
    cupboardKnob('CK-1012', CK_SIX_FINISHES, 'SB'),
    cupboardKnob('CK-1024', CK_RAB_EIGHT_FINISHES, 'SC'),
    cupboardKnob('CK-1025', ['PB', 'PC', 'PN', 'RAB', 'BL'], 'PB'),
    cupboardKnob('CK-1026', CK_RAB_EIGHT_FINISHES, 'BL'),
    cupboardPull('CP-1001', CP_TEN_FINISHES, 'SB', {
        material: 'Solid Brass',
        specs: [
            { label: 'Style', value: 'Ridged Cup Pull' },
            { label: 'Centres', value: '76mm c/c' }
        ]
    }),
    cupboardPull('CP-1002', CK_RAB_EIGHT_FINISHES, 'BL', {
        material: 'Solid Brass',
        specs: [
            { label: 'Style', value: 'Hammered Ridged Cup Pull' },
            { label: 'Centres', value: '76mm c/c' }
        ]
    }),
    cupboardPull('CP-1003', CP_TEN_FINISHES, 'PC', {
        material: 'Solid Brass',
        specs: [
            { label: 'Style', value: 'Cup Pull' },
            { label: 'Centres', value: '57mm c/c' }
        ]
    }),
    cupboardPull('CP-1004', CP_TEN_FINISHES, 'UAB', {
        material: 'Solid Brass',
        specs: [
            { label: 'Style', value: 'Cup Pull' },
            { label: 'Overall Length', value: '97mm' }
        ]
    })
];

const MORTICE_DESC = 'Solid brass mortice door knob, precision-crafted and hand-finished for enduring quality.';
const CENTER_DOOR_DESC = 'Solid brass center door knob, precision-crafted and hand-finished for enduring quality.';
const MK_AN_FINISHES = ['SC', 'PB', 'PC', 'PN', 'SN', 'AN'];

function morticeKnob(id, finishes, defaultFinish) {
    return catalogProduct(
        id,
        finishes,
        defaultFinish || 'SC',
        'mortice-knob',
        'Mortice Knob/03_Mortice Knobs/' + id,
        'Mortice Knob',
        MORTICE_DESC
    );
}

function centerDoorKnob(id, finishes, defaultFinish) {
    return catalogProduct(
        id,
        finishes,
        defaultFinish || 'PB',
        'center-door-knob',
        'Center Door knob/04_Center Door knob/' + id,
        'Center Door Knob',
        CENTER_DOOR_DESC
    );
}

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

function backplateDetails({
    variant,
    material = 'Zinc',
    size = null,
    shaped = false,
    multiFinish = true,
    packaging = true,
    materialNote = 'Made from premium quality zinc.',
    zincAluOption = false
}) {
    const CONFIG = {
        lock: {
            type: 'Lever on Lock Backplate',
            sprung: 'Sprung Lever on Lock Back Plate',
            centreSpec: '57mm c/c',
            centreFeature: '57mm centre'
        },
        euro: {
            type: 'Lever on Euro Lock Backplate',
            sprung: 'Sprung Lever on Euro Lock Back Plate',
            centreSpec: '47.5mm c/c',
            centreFeature: '47.50mm centre'
        },
        latch: {
            type: 'Lever on Latch Backplate',
            sprung: 'Sprung Lever on Latch Back Plate',
            centreSpec: null,
            centreFeature: null
        },
        bathroom: {
            type: 'Lever on Bathroom Backplate',
            sprung: 'Sprung Lever on Bathroom Back Plate',
            centreSpec: '57mm c/c',
            centreFeature: '57mm centre'
        },
        privacy: {
            type: 'Lever on Privacy Backplate',
            sprung: 'Sprung Lever on Bathroom Back Plate',
            centreSpec: '36mm c/c',
            centreFeature: '36mm centre'
        }
    }[variant];

    const specs = [{ label: 'Type', value: CONFIG.type }];
    if (shaped) specs.push({ label: 'Backplate Style', value: 'Shaped Backplate' });
    if (size) specs.push({ label: 'Backplate Size', value: size });
    if (CONFIG.centreSpec) specs.push({ label: 'Centres', value: CONFIG.centreSpec });
    specs.push({ label: 'Door Thickness', value: '35-54mm' });

    const features = [CONFIG.sprung, 'Face fixing'];
    if (CONFIG.centreFeature) features.push(CONFIG.centreFeature);
    features.push('Suitable for 35-54mm door thickness', 'Installation fixings included');
    if (multiFinish) features.push('Available in multiple finishes');
    if (packaging) features.push('Customised packaging');
    if (materialNote) features.push(materialNote);
    if (zincAluOption) features.push('Zinc/Aluminium handle option available');

    return { desc: '', material, specs, features };
}

const BACKPLATE_DETAILS = {
    'MH-1043': backplateDetails({ variant: 'lock', size: '170mm × 40mm' }),
    'MH-1044': backplateDetails({ variant: 'euro' }),
    'MH-1045': backplateDetails({ variant: 'latch', size: '170mm × 40mm' }),
    'MH-1046': backplateDetails({ variant: 'bathroom', size: '170mm × 40mm' }),
    'MH-1047': backplateDetails({ variant: 'lock', size: '170mm × 40mm' }),
    'MH-1048': backplateDetails({ variant: 'euro', size: '170mm × 40mm' }),
    'MH-1049': backplateDetails({ variant: 'latch', size: '170mm × 40mm' }),
    'MH-1050': backplateDetails({ variant: 'bathroom', size: '170mm × 40mm' }),
    'MH-1075': backplateDetails({ variant: 'lock' }),
    'MH-1076': backplateDetails({ variant: 'euro' }),
    'MH-1077': backplateDetails({ variant: 'latch' }),
    'MH-1078': backplateDetails({ variant: 'bathroom' }),
    'MH-1080': backplateDetails({ variant: 'lock' }),
    'MH-1081': backplateDetails({ variant: 'euro' }),
    'MH-1082': backplateDetails({ variant: 'latch' }),
    'MH-1083': backplateDetails({ variant: 'bathroom' }),
    'MH-1084': backplateDetails({ variant: 'lock', shaped: true, material: 'Zinc & Zinc/Alu', multiFinish: false, materialNote: null, zincAluOption: true }),
    'MH-1085': backplateDetails({ variant: 'euro', shaped: true, material: 'Zinc & Zinc/Alu', multiFinish: false, packaging: false, materialNote: null, zincAluOption: true }),
    'MH-1086': backplateDetails({ variant: 'latch', shaped: true, material: 'Zinc & Zinc/Alu', multiFinish: false, materialNote: null, zincAluOption: true }),
    'MH-1087': backplateDetails({ variant: 'bathroom', shaped: true, material: 'Zinc & Zinc/Alu', multiFinish: false, materialNote: null, zincAluOption: true }),
    'MH-1088': backplateDetails({ variant: 'lock', material: 'Zinc & Zinc/Alu', multiFinish: false, materialNote: null, zincAluOption: true }),
    'MH-1089': backplateDetails({ variant: 'euro', material: 'Zinc & Zinc/Alu', multiFinish: false, packaging: false, materialNote: null, zincAluOption: true }),
    'MH-1090': backplateDetails({ variant: 'latch', material: 'Zinc & Zinc/Alu', multiFinish: false, materialNote: null, zincAluOption: true }),
    'MH-1091': backplateDetails({ variant: 'bathroom', material: 'Zinc & Zinc/Alu', multiFinish: false, materialNote: null, zincAluOption: true }),
    'MH-1092': backplateDetails({ variant: 'privacy', material: 'Zinc & Zinc/Alu', multiFinish: false, materialNote: null, zincAluOption: true }),
    'MH-1093': backplateDetails({ variant: 'lock', multiFinish: false, materialNote: null, zincAluOption: true }),
    'MH-1094': backplateDetails({ variant: 'euro', multiFinish: false, packaging: false, materialNote: null, zincAluOption: true }),
    'MH-1095': backplateDetails({ variant: 'latch', multiFinish: false, materialNote: null, zincAluOption: true }),
    'MH-1096': backplateDetails({ variant: 'bathroom', multiFinish: false, materialNote: null, zincAluOption: true }),
    'MH-1097': backplateDetails({ variant: 'lock', multiFinish: false, materialNote: null, zincAluOption: true }),
    'MH-1098': backplateDetails({ variant: 'euro', multiFinish: false, packaging: false, materialNote: null, zincAluOption: true }),
    'MH-1099': backplateDetails({ variant: 'latch', multiFinish: false, materialNote: null, zincAluOption: true }),
    'MH-1100': backplateDetails({ variant: 'bathroom', multiFinish: false, materialNote: null, zincAluOption: true }),
    'MH-1101': backplateDetails({ variant: 'privacy', multiFinish: false, materialNote: null, zincAluOption: true })
};

function backplateProduct(id, finishes) {
    return mhProduct(
        id,
        finishes || STANDARD_ROSE_FINISHES,
        'SC',
        null,
        'lever-on-backplate',
        'Lever on Backplate/' + id,
        BACKPLATE_DETAILS[id] || null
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

function roseDetails({
    material = 'Brass',
    type = 'Lever On Round Rose',
    fixing = 'Concealed fixing',
    roseSize = null,
    roseType = null,
    dimensions = null,
    leverDiameter = null,
    doorThickness = '35-54mm',
    packaging = true,
    materialNote = null,
    extraFeatures = [],
    includeSprung = true,
    desc = ''
} = {}) {
    const specs = [{ label: 'Type', value: type }];
    if (roseType) specs.push({ label: 'Rose Type', value: roseType });
    if (roseSize) specs.push({ label: 'Rose Size', value: roseSize });
    if (dimensions) specs.push({ label: 'Dimensions', value: dimensions });
    if (leverDiameter) specs.push({ label: 'Lever Diameter', value: leverDiameter });
    if (doorThickness) specs.push({ label: 'Door Thickness', value: doorThickness });

    const features = [];
    if (includeSprung) {
        features.push(type === 'Lever On Square Rose' ? 'Sprung Lever on Square Rose' : 'Sprung Lever on Round Rose');
    }
    if (fixing) features.push(fixing);
    if (doorThickness) features.push('Suitable for ' + doorThickness + ' door thickness');
    features.push('Installation fixings included', 'Available in multiple finishes');
    if (packaging) features.push('Customised packaging');
    if (materialNote) features.push(materialNote);
    features.push(...extraFeatures);

    return { desc, material, specs, features };
}

const BRASS_ROUND_50X11 = roseDetails({
    roseSize: '50mm dia. × 11mm Height',
    materialNote: 'Made from premium quality brass.'
});
const BRASS_SQUARE_50X11 = roseDetails({
    type: 'Lever On Square Rose',
    roseSize: '50mm × 11mm Height',
    materialNote: 'Made from premium quality brass.'
});
const BRASS_ROUND_50X6 = roseDetails({
    roseSize: '50mm dia. × 6mm Height',
    materialNote: 'Made from premium quality brass.'
});
const BRASS_SQUARE_50X6 = roseDetails({
    type: 'Lever On Square Rose',
    roseSize: '50mm × 6mm Height',
    materialNote: 'Made from premium quality brass.'
});
const BRASS_FACE_FIXING = roseDetails({
    fixing: 'Face fixing',
    materialNote: 'Made from premium quality brass.'
});
const ZINC_PUSH_115X65 = roseDetails({
    material: 'Zinc',
    roseType: 'Push On Rose',
    dimensions: '115mm × 65mm',
    materialNote: 'Made from premium quality zinc.'
});
const ZINC_SCREW_ON = roseDetails({
    material: 'Zinc',
    roseType: 'Screw On Rose',
    materialNote: 'Made from premium quality zinc.'
});
const ZINC_SCREW_ON_BASE = roseDetails({
    material: 'Zinc',
    roseType: 'Screw On Rose'
});

window.DOOR_PRODUCTS = [
    mhProduct('MH-1001', ['SB', 'CP', 'MAB', 'MBL'], 'SB', null, null, null, BRASS_ROUND_50X11),
    mhProduct('MH-1002', ARCH_BRONZE_FINISHES, 'SB', null, null, null, BRASS_ROUND_50X11),
    mhProduct('MH-1003', ['SB', 'PB', 'PC', 'SN', 'AB', 'MBL'], 'SB', null, null, null, roseDetails({
        leverDiameter: '19mm (Return to Door)',
        materialNote: 'Made from premium quality brass.'
    })),
    mhProduct('MH-1004', ['SB', 'MB', 'GM', 'MAB', 'UBZ'], 'SB', null, null, null, BRASS_ROUND_50X11),
    mhProduct('MH-1005', ARCH_BRONZE_FINISHES, 'SB', null, null, null, BRASS_ROUND_50X11),
    mhProduct('MH-1006', ['CP', 'MAB', 'MBL', 'RG-PVD'], 'CP', null, null, null, BRASS_ROUND_50X11),
    mhProduct('MH-1007', ['SB', 'SS', 'MAB', 'UBZ'], 'SB', null, null, null, BRASS_ROUND_50X11),
    mhProduct('MH-1008', ARCH_BRONZE_FINISHES, 'SB', null, null, null, BRASS_ROUND_50X11),
    mhProduct('MH-1009', ARCH_BRONZE_FINISHES, 'SB', null, null, null, BRASS_ROUND_50X11),
    mhProduct('MH-1010', ['SB', 'PB', 'BN', 'MB', 'MAB', 'ABZ', 'UBZ'], 'SB', null, null, null, BRASS_SQUARE_50X11),
    mhProduct('MH-1011', ['SC', 'SB', 'PC', 'PB', 'DBZ', 'MBL'], 'SC', null, null, null, BRASS_ROUND_50X6),
    mhProduct('MH-1012', ['SN'], 'SN', null, null, null, BRASS_SQUARE_50X6),
    mhProduct('MH-1013', ['PN', 'PC', 'PB', 'DBZ', 'MBL'], 'PN', null, null, null, BRASS_ROUND_50X6),
    mhProduct('MH-1015', ['SC', 'SN', 'PC', 'PB', 'DBZ', 'MBL'], 'SC', null, null, null, BRASS_ROUND_50X6),
    mhProduct('MH-1020', ['SB', 'PB', 'MB', 'MAB', 'ABZ', 'UBZ'], 'SB', null, null, null, BRASS_ROUND_50X11),
    mhProduct('MH-1022', null, null, null, null, null, roseDetails({
        fixing: 'Face fixing',
        doorThickness: null,
        materialNote: 'Made from premium quality brass.'
    })),
    mhProduct('MH-1023', null, null, null, null, null, BRASS_FACE_FIXING),
    mhProduct('MH-1024', null, null, null, null, null, BRASS_FACE_FIXING),
    mhProduct('MH-1025', null, null, null, null, null, BRASS_FACE_FIXING),
    mhProduct('MH-1026', null, null, null, null, null, BRASS_FACE_FIXING),
    mhProduct('MH-1027', null, null, null, null, null, BRASS_FACE_FIXING),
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
        },
        null,
        null,
        roseDetails({ fixing: 'Face fixing' })
    ),
    mhProduct('MH-1029', null, null, null, null, null, BRASS_FACE_FIXING),
    mhProduct('MH-1030', null, null, null, null, null, BRASS_FACE_FIXING),
    mhProduct('MH-1031', null, null, null, null, null, BRASS_FACE_FIXING),
    mhProduct('MH-1032', null, null, null, null, null, BRASS_FACE_FIXING),
    mhProduct('MH-1033', null, null, null, null, null, BRASS_FACE_FIXING),
    mhProduct('MH-1034', null, null, null, null, null, BRASS_FACE_FIXING),
    mhProduct('MH-1035', null, null, null, null, null, roseDetails({
        fixing: 'Face fixing',
        packaging: false,
        materialNote: 'Made from premium quality brass.'
    })),
    mhProduct('MH-1037', STANDARD_ROSE_FINISHES, 'SC', null, null, null, ZINC_PUSH_115X65),
    mhProduct('MH-1038', ['AB'], 'AB', null, null, null, ZINC_PUSH_115X65),
    mhProduct('MH-1041', STANDARD_ROSE_FINISHES, 'SC', null, null, null, roseDetails({
        material: 'Zinc',
        roseType: 'Push On Rose',
        materialNote: 'Made from premium quality zinc.'
    })),
    mhProduct('MH-1042', ['SC-CP', 'AB', 'MBL'], 'SC-CP', null, null, null, roseDetails({
        material: 'Zinc',
        roseType: 'Push On Rose',
        includeSprung: false,
        packaging: false,
        materialNote: 'Made from premium quality zinc.'
    })),
    mhProduct('MH-1051', SEVEN_ROSE_FINISHES, 'SC', null, null, null, ZINC_SCREW_ON),
    mhProduct('MH-1052', SEVEN_ROSE_FINISHES, 'SC', null, null, null, ZINC_SCREW_ON),
    mhProduct('MH-1053', ['SC-CP', 'PN-SN', 'CP-MBL', 'MBL'], 'SC-CP', {
        'SC-CP': 'SC_CP.jpg',
        'PN-SN': 'PN_SN.jpg'
    }, null, null, ZINC_SCREW_ON_BASE),
    mhProduct('MH-1054', ['SC-CP', 'PN', 'PC', 'AB', 'MBL'], 'SC-CP', {
        'SC-CP': 'SCCP.jpg'
    }, null, null, ZINC_SCREW_ON),
    mhProduct('MH-1055', SEVEN_ROSE_FINISHES, 'SC', null, null, null, ZINC_SCREW_ON),
    mhProduct('MH-1057', ['SC', 'SC-CP', 'PN-SN', 'PC', 'AB', 'MBL'], 'SC', {
        'SC-CP': 'SC_CP.jpg',
        'PN-SN': 'PN_SN.jpg'
    }, null, null, ZINC_SCREW_ON),
    mhProduct('MH-1062', ['SC', 'PN', 'PC', 'AB', 'MBL'], 'SC', null, null, null, ZINC_SCREW_ON),
    mhProduct('MH-1068', ['SC-CP', 'AB', 'MBL'], 'SC-CP', {
        'SC-CP': 'SC_CP.jpg'
    }, null, null, ZINC_SCREW_ON_BASE),
    mhProduct('MH-1069', ['SC-CP', 'PN-SN'], 'SC-CP', {
        'SC-CP': 'SC_CP.jpg',
        'PN-SN': 'PN_SN.jpg'
    }, null, null, {
        desc: 'Zinc lever handle on screw-on round rose.',
        material: 'Zinc',
        specs: [
            { label: 'Type', value: 'Lever On Round Rose' },
            { label: 'Rose Type', value: 'Screw On Rose' }
        ]
    }),
    mhProduct('MH-1071', ['SC-CP'], 'SC-CP', {
        'SC-CP': 'SC_CP.jpg'
    }, null, null, ZINC_SCREW_ON_BASE),
    mhProduct('MH-1073', STANDARD_ROSE_FINISHES, 'SC', null, null, null, roseDetails({
        material: 'Zinc & Zinc/Alu',
        roseType: 'Screw On Rose',
        materialNote: 'Made from premium quality zinc/aluminium.',
        extraFeatures: ['Zinc/Aluminium handle option available']
    })),
    mhProduct('MH-1074', STANDARD_ROSE_FINISHES, 'SC', null, null, null, ZINC_SCREW_ON),
    mhProduct('MH-1079', STANDARD_ROSE_FINISHES, 'SC', null, null, null, ZINC_SCREW_ON),
    ...BACKPLATE_STANDARD_IDS.map(id => backplateProduct(id)),
    ...BACKPLATE_EB_PREFIX_IDS.map(id => backplateProduct(id, BACKPLATE_EB_FINISHES)),
    backplateProduct('MH-1098', ['SC', 'PC', 'SB']),
    ...BACKPLATE_EB_SUFFIX_IDS.map(id => backplateProduct(id, BACKPLATE_EB_FINISHES)),
    morticeKnob('MK-1001', ['SC', 'PB', 'PC', 'SN', 'AB', 'MBL']),
    morticeKnob('MK-1002', ['PB', 'PC', 'PN', 'MBL'], 'PB'),
    morticeKnob('MK-1003', ['SC', 'SB', 'PB', 'PC', 'PN', 'PVD-PB']),
    morticeKnob('MK-1004', MK_AN_FINISHES),
    morticeKnob('MK-1005', MK_AN_FINISHES),
    morticeKnob('MK-1006', MK_AN_FINISHES),
    morticeKnob('MK-1007', MK_AN_FINISHES),
    morticeKnob('MK-1008', MK_AN_FINISHES),
    centerDoorKnob('CDK-1001', ['PB', 'SC', 'PC', 'AB', 'MBL', 'PVD-PB'])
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

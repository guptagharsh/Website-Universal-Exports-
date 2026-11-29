/**
 * Shared Door Hardware catalog data used by door-hardware.html and product.html.
 */
window.FINISH_NAMES = {
    SC: 'Satin Chrome',
    SB: 'Satin Brass',
    PN: 'Polished Nickel',
    PC: 'Polished Chrome',
    PB: 'Polished Brass',
    MB: 'Matte Black',
    MBL: 'Matte Black',
    'PVD-MBL': 'PVD Matte Black',
    AB: 'Antique Brass',
    ABZ: 'Antique Bronze',
    MAB: 'Matt Antique Brass',
    UBZ: 'Urban Bronze',
    BN: 'Brushed Nickel',
    SN: 'Satin Nickel',
    GM: 'Gun Metal',
    SS: 'Satin Stainless Steel',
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
        image: null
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

const DEFAULT_DESC = 'Solid brass door hardware, precision-crafted and hand-finished for enduring quality.';
const CLASSIC_FINISHES = ['SC', 'SB', 'PN', 'PC', 'PB', 'PVD-MBL'];

function mhProduct(id, finishes, defaultFinish, finishFiles, category) {
    return {
        id,
        category: category || 'lever-on-rose',
        name: 'Door Handle ' + id,
        code: id,
        folder: id,
        ext: '.jpg',
        finishes: finishes || CLASSIC_FINISHES,
        defaultFinish: defaultFinish || 'SC',
        finishFiles: finishFiles || null,
        desc: DEFAULT_DESC
    };
}

window.DOOR_PRODUCTS = [
    mhProduct('MH-1002', ['SB', 'PB', 'BN', 'MAB', 'ABZ', 'UBZ'], 'SB'),
    mhProduct('MH-1003', ['SB', 'PB', 'PC', 'SN', 'AB', 'MBL'], 'SB'),
    mhProduct('MH-1004', ['SB', 'MB', 'GM', 'MAB', 'UBZ'], 'SB'),
    mhProduct('MH-1005', ['SB', 'PB', 'BN', 'MAB', 'ABZ', 'UBZ'], 'SB'),
    mhProduct('MH-1007', ['SB', 'SS', 'MAB', 'UBZ'], 'SB'),
    mhProduct('MH-1008', ['SB', 'PB', 'BN', 'MAB', 'ABZ', 'UBZ'], 'SB'),
    mhProduct('MH-1009', ['SB', 'PB', 'BN', 'MAB', 'ABZ', 'UBZ'], 'SB'),
    mhProduct('MH-1010', ['SB', 'PB', 'BN', 'MB', 'MAB', 'ABZ', 'UBZ'], 'SB'),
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
    mhProduct('MH-1034')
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

// methods inherited from SHAPE, available in every class
const shapeMethods = [
    {
        name: 'NachRechtsBewegen',
        parameters: [
            'number' // distance
        ]
    },
    {
        name: 'NachLinksBewegen',
        parameters: [
            'number' // distance
        ]
    },
    {
        name: 'NachObenBewegen',
        parameters: [
            'number' // distance
        ]
    },
    {
        name: 'NachUntenBewegen',
        parameters: [
            'number' // distance
        ]
    },
]

// name: display name
// name2: internal name
let globalClassesList = [
    {
        name: 'KREIS',
        attributes: [
            {
                name: 'füllfarbe',
                name2: 'fillColor',
                type: 'string'
            },
            {
                name: 'linienart',
                name2: 'lineStyle',
                type: 'string'
            },
            {
                name: 'linienfarbe',
                name2: 'lineColor',
                type: 'string'
            },
            {
                name: 'linienstärke',
                name2: 'lineWidth',
                type: 'number'
            },
            {
                name: 'mittelpunktX',
                name2: 'x',
                type: 'number'
            },
            {
                name: 'mittelpunktY',
                name2: 'y',
                type: 'number'
            },
            {
                name: 'radius',
                name2: '',
                type: 'number'
            },
            {
                name: '',
                name2: 'w',
                type: 'number'
            },
            {
                name: '',
                name2: 'l',
                type: 'number'
            },
        ],
        methods: [
            {
                name: 'MittelpunktSetzen',
                parameters: [
                    'number', // x
                    'number' // y
                ],
            },
            {
                name: 'FüllfarbeSetzen',
                parameters: [
                    'color' // f
                ],
            },
            {
                name: 'RadiusSetzen',
                parameters: [
                    'number' // r
                ]
            },
            {
                name: 'LinienstärkeSetzen',
                parameters: [
                    'number'
                ]
            },
            {
                name: 'LinienfarbeSetzen',
                parameters: [
                    'color'
                ]
            },
            {
                name: 'LinienartSetzen',
                parameters: [
                    'lineStyle'
                ]
            },
            ...shapeMethods,
        ],
    },
    {
        name: 'RECHTECK',
        attributes: [
            {
                name: 'breite',
                name2: 'w',
                type: 'number',
            },
            {
                name: 'füllfarbe',
                name2: 'fillColor',
                type: 'string'
            },
            {
                name: 'länge',
                name2: 'h',
                type: 'number'
            },
            {
                name: 'linienart',
                name2: 'lineStyle',
                type: 'string'
            },
            {
                name: 'linienfarbe',
                name2: 'lineColor',
                type: 'string'
            },
            {
                name: 'linienstärke',
                name2: 'lineWidth',
                type: 'number'
            },
            {
                name: 'xKoordinate',
                name2: 'x',
                type: 'number'
            },
            {
                name: 'yKoordinate',
                name2: 'y',
                type: 'number'
            },
        ],
        methods: [
            {
                name: 'PositionSetzen',
                parameters: [
                    'number', // x
                    'number' // y
                ]
            },
            {
                name: 'FüllfarbeSetzen',
                parameters: [
                    'color' // f
                ]
            },
            {
                name: 'LängeSetzen',
                parameters: [
                    'number' // l
                ]
            },
            {
                name: 'BreiteSetzen',
                parameters: [
                    'number' // b
                ]
            },
            {
                name: 'LinienstärkeSetzen',
                parameters: [
                    'number'
                ]
            },
            {
                name: 'LinienfarbeSetzen',
                parameters: [
                    'color'
                ]
            },
            {
                name: 'LinienartSetzen',
                parameters: [
                    'lineStyle'
                ]
            },
            ...shapeMethods,
        ],
    },
    {
        name: 'DREIECK',
        attributes: [
            {
                name: 'breite',
                name2: 'w',
                type: 'number',
            },
            {
                name: 'füllfarbe',
                name2: 'fillColor',
                type: 'string'
            },
            {
                name: 'höhe',
                name2: 'h',
                type: 'number'
            },
            {
                name: 'linienart',
                name2: 'lineStyle',
                type: 'string'
            },
            {
                name: 'linienfarbe',
                name2: 'lineColor',
                type: 'string'
            },
            {
                name: 'linienstärke',
                name2: 'lineWidth',
                type: 'number'
            },
            {
                name: 'xKoordinate',
                name2: 'x',
                type: 'number'
            },
            {
                name: 'yKoordinate',
                name2: 'y',
                type: 'number'
            },
        ],
        methods: [
            {
                name: 'PositionSetzen',
                parameters: [
                    'number', // x
                    'number' // y
                ]
            },
            {
                name: 'FüllfarbeSetzen',
                parameters: [
                    'color' // f
                ]
            },
            {
                name: 'HöheSetzen',
                parameters: [
                    'number' // h
                ]
            },
            {
                name: 'BreiteSetzen',
                parameters: [
                    'number' // b
                ]
            },
            {
                name: 'LinienstärkeSetzen',
                parameters: [
                    'number'
                ]
            },
            {
                name: 'LinienfarbeSetzen',
                parameters: [
                    'color'
                ]
            },
            {
                name: 'LinienartSetzen',
                parameters: [
                    'lineStyle'
                ]
            },
            ...shapeMethods,
        ],
    },
    {
        name: 'GRUPPE',
        attributes: [
            {
                name: 'breite',
                name2: 'w',
                type: 'number',
            },
            {
                name: 'höhe',
                name2: 'h',
                type: 'number'
            },
            {
                name: 'xKoordinate',
                name2: 'x',
                type: 'number'
            },
            {
                name: 'yKoordinate',
                name2: 'y',
                type: 'number'
            },
        ],
        methods: [
            {
                name: 'ObjektAufnehmen',
                parameters: [
                    'object' // name
                ],
            },
            {
                name: 'ObjektEntfernen',
                parameters: [
                    'object' // name
                ]
            },
            {
                name: 'NachRechtsBewegen',
                parameters: [
                    'number', // distance
                ]
            },
            {
                name: 'NachLinksBewegen',
                parameters: [
                    'number', // distance
                ]
            },
            {
                name: 'NachObenBewegen',
                parameters: [
                    'number', // distance
                ]
            },
            {
                name: 'NachUntenBewegen',
                parameters: [
                    'number', // distance
                ]
            },
        ],
    }
]
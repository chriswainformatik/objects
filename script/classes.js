// methods inherited from SHAPE, available in every class
const shapeMethods = [
    {
        name: 'NachRechtsBewegen',
        parameters: [
            'number' // distance
        ],
        parameterNames: ['strecke']
    },
    {
        name: 'NachLinksBewegen',
        parameters: [
            'number' // distance
        ],
        parameterNames: ['strecke']
    },
    {
        name: 'NachObenBewegen',
        parameters: [
            'number' // distance
        ],
        parameterNames: ['strecke']
    },
    {
        name: 'NachUntenBewegen',
        parameters: [
            'number' // distance
        ],
        parameterNames: ['strecke']
    },
]

// name: display name
// name2: internal name
// parameters: types of the parameters, used to check method calls
// parameterNames: display names of the parameters (same order), shown in the help sidebar
// note: optional explanation of a method, shown in the help sidebar
// The order of the classes is also the order in the help sidebar: shapes alphabetically, then GRUPPE
let globalClassesList = [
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
                ],
                parameterNames: ['neueXKoordinate', 'neueYKoordinate'],
                note: 'setzt die Position der linken unteren Ecke'
            },
            {
                name: 'FüllfarbeSetzen',
                parameters: [
                    'color' // f
                ],
                parameterNames: ['neueFarbe']
            },
            {
                name: 'HöheSetzen',
                parameters: [
                    'number' // h
                ],
                parameterNames: ['neueHöhe']
            },
            {
                name: 'BreiteSetzen',
                parameters: [
                    'number' // b
                ],
                parameterNames: ['neueBreite']
            },
            {
                name: 'LinienstärkeSetzen',
                parameters: [
                    'number'
                ],
                parameterNames: ['neueStärke']
            },
            {
                name: 'LinienfarbeSetzen',
                parameters: [
                    'color'
                ],
                parameterNames: ['neueFarbe']
            },
            {
                name: 'LinienartSetzen',
                parameters: [
                    'lineStyle'
                ],
                parameterNames: ['neueArt']
            },
            ...shapeMethods,
        ],
    },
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
                parameterNames: ['neueXKoordinate', 'neueYKoordinate']
            },
            {
                name: 'FüllfarbeSetzen',
                parameters: [
                    'color' // f
                ],
                parameterNames: ['neueFarbe']
            },
            {
                name: 'RadiusSetzen',
                parameters: [
                    'number' // r
                ],
                parameterNames: ['neuerRadius']
            },
            {
                name: 'LinienstärkeSetzen',
                parameters: [
                    'number'
                ],
                parameterNames: ['neueStärke']
            },
            {
                name: 'LinienfarbeSetzen',
                parameters: [
                    'color'
                ],
                parameterNames: ['neueFarbe']
            },
            {
                name: 'LinienartSetzen',
                parameters: [
                    'lineStyle'
                ],
                parameterNames: ['neueArt']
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
                ],
                parameterNames: ['neueXKoordinate', 'neueYKoordinate'],
                note: 'setzt die Position der linken unteren Ecke'
            },
            {
                name: 'FüllfarbeSetzen',
                parameters: [
                    'color' // f
                ],
                parameterNames: ['neueFarbe']
            },
            {
                name: 'HöheSetzen',
                parameters: [
                    'number' // h
                ],
                parameterNames: ['neueHöhe']
            },
            {
                name: 'BreiteSetzen',
                parameters: [
                    'number' // b
                ],
                parameterNames: ['neueBreite']
            },
            {
                name: 'LinienstärkeSetzen',
                parameters: [
                    'number'
                ],
                parameterNames: ['neueStärke']
            },
            {
                name: 'LinienfarbeSetzen',
                parameters: [
                    'color'
                ],
                parameterNames: ['neueFarbe']
            },
            {
                name: 'LinienartSetzen',
                parameters: [
                    'lineStyle'
                ],
                parameterNames: ['neueArt']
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
                parameterNames: ['objektname']
            },
            {
                name: 'ObjektEntfernen',
                parameters: [
                    'object' // name
                ],
                parameterNames: ['objektname']
            },
            {
                name: 'NachRechtsBewegen',
                parameters: [
                    'number', // distance
                ],
                parameterNames: ['strecke']
            },
            {
                name: 'NachLinksBewegen',
                parameters: [
                    'number', // distance
                ],
                parameterNames: ['strecke']
            },
            {
                name: 'NachObenBewegen',
                parameters: [
                    'number', // distance
                ],
                parameterNames: ['strecke']
            },
            {
                name: 'NachUntenBewegen',
                parameters: [
                    'number', // distance
                ],
                parameterNames: ['strecke']
            },
        ],
    }
]
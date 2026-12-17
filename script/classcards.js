// Creates the class cards and method listings in the help sidebar from globalClassesList (see classes.js)

/**
 * Creates an element with the given CSS class and text content.
 */
function createHelpElement(tagName, cssClass = '', text = '') {
    var element = document.createElement(tagName)
    if (cssClass) element.className = cssClass
    element.textContent = text
    return element
}

/**
 * @returns the method as shown to the user, e.g. MittelpunktSetzen(neueXKoordinate, neueYKoordinate)
 */
function getMethodSignature(method) {
    return method.name + '(' + method.parameterNames.join(', ') + ')'
}

/**
 * Creates the class card (as table) with all attributes and methods of a class.
 */
function createClassCard(cls) {
    var wrapper = createHelpElement('div', 'class-card-wrapper')
    var table = createHelpElement('table', 'class-card')
    wrapper.append(table)

    function addRow(cell) {
        table.insertRow().append(cell)
    }

    addRow(createHelpElement('th', 'class-card-heading', cls.name))

    // attributes without a display name are only used internally
    var attributes = cls.attributes.filter(attr => attr.name.length > 0)
    attributes.forEach((attr, i) => {
        var isLast = i == attributes.length - 1
        addRow(createHelpElement('td', isLast ? 'class-card-last-attr' : '', attr.name))
    })

    var methods = [...cls.methods].sort((a, b) => a.name.localeCompare(b.name, 'de'))
    methods.forEach(method => {
        addRow(createHelpElement('td', '', getMethodSignature(method) + (method.note ? '*' : '')))
        if (method.note)
            wrapper.append(createHelpElement('span', 'text-secondary', '*' + method.note))
    })

    return wrapper
}

/**
 * Creates the simple list with all methods of a class.
 */
function createMethodListing(cls) {
    var wrapper = createHelpElement('div', 'method-listing-wrapper')
    var list = createHelpElement('ul')
    wrapper.append(createHelpElement('h6', '', cls.name), list)

    cls.methods.forEach(method => {
        var item = createHelpElement('li')
        item.append(createHelpElement('code', '', getMethodSignature(method)))
        if (method.note)
            item.append(createHelpElement('br'), createHelpElement('span', 'text-secondary', '(' + method.note + ')'))
        list.append(item)
    })

    return wrapper
}

globalClassesList.forEach(cls => {
    var container = createHelpElement('div', 'mt-4')
    container.append(createClassCard(cls), createMethodListing(cls))
    document.getElementById('class-cards').append(container)
})

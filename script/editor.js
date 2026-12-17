/*
 * Objects Language Definition
 */
CodeMirror.defineSimpleMode("objectslang", {
    start: [
        { regex: /wiederhole |Wiederhole /, token: "repeatstart", next: "repeatcount" },
        { regex: /\*wiederhole|endewiederhole|\*Wiederhole|Endewiederhole/, token: "repeatend", next: "start" },
        { regex: /[a-zA-Z][a-zA-Z0-9]*/, token: "identifier", next: "seperator" }
    ],
    seperator: [
        { regex: /:/, token: "seperator", next: "instancecreation" },
        { regex: /./, token: "seperator", next: "methodcall" }
    ],
    instancecreation: [
        { regex: /[A-Z]*/, token: "classname", next: "start" }
    ],
    methodcall: [
        { regex: /[a-zäöüA-ZÄÖÜ][a-zäöüßA-ZÄÖÜ0-9]*/, token: "methodcall", next: "paranthesis" }
    ],
    paranthesis: [
        { regex: /\(/, next: "param" },
        { regex: /\)/, next: "start" }
    ],
    param: [
        { regex: /[0-9]+/, token: "number", next: "paramseperator" },
        { regex: /("[a-zäöüA-ZÄÖÜ][a-zäöüßA-ZÄÖÜ0-9]*"|[a-zäöü?A-ZÄÖÜ][a-zäöüßA-ZÄÖÜ0-9]*)/, token: "string", next: "paramseperator" }
    ],
    paramseperator: [
        { regex: /,/, next: "param" },
        { regex: /\)/, next: "start" }
    ],
    repeatcount: [
        { regex: /[0-9]+/, token: "number", next: "repeatkeyword2"}
    ],
    repeatkeyword2: [
        { regex: / mal:| Mal:/, token: "repeatkeyword2", next: "start" }
    ],
})

const keywords = [ "wiederhole", "endewiederhole" ]

/**
 * Create the CodeMirror instance.
 */
var editor = CodeMirror.fromTextArea(myTextarea, {
    lineNumbers: true,
    mode: "objectslang"
});
document.getElementsByClassName('CodeMirror')[0].classList.add('border')


var runner = undefined
var popovers = []

var editorExampleCode = undefined
var editorExpertModeExample = undefined


/**
 * Do a few things on startup.
 */
document.addEventListener('DOMContentLoaded', function () {
    runner = new CodeRunner(globalClassesList)
    document.getElementById('btn-run-code').addEventListener('click', () => runCode())
    document.getElementById('btn-save-video').addEventListener('click', recordVideo)
    // enable popovers
    var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'))
    var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl)
    })

    // velocity control
    var velocityInput = document.getElementById('velocity')
    var applyVelocity = () => runner.setStepDelay(velocityInput.max - velocityInput.value)
    // 'input' fires while dragging, 'change' only after releasing the slider
    velocityInput.addEventListener('input', applyVelocity)
    applyVelocity()
    // browsers may restore the slider position after a reload without firing an event
    window.addEventListener('pageshow', applyVelocity)

    // autocompletion options
    // load settings from web storage
    var enableAutocomplete = localStorage.getItem('enable-autocomplete') == 'true';
    toggleAutocompletion(enableAutocomplete)
    document.getElementById('check-enable-autocomplete').checked = enableAutocomplete

    document.getElementById('check-enable-autocomplete').addEventListener('change', (e) => toggleAutocompletion(e.target.checked))

    // expert mode (enables the repeat command)
    var expertMode = localStorage.getItem('expert-mode') == 'true'
    // set this to always true for the moment
    expertMode = true
    runner.setExpertMode(expertMode)
    document.getElementById('check-expert-mode').checked = expertMode
    document.getElementById('check-expert-mode').addEventListener('change', (e) => runner.setExpertMode(e.target.checked))

    // save and load handlers
    document.getElementById('btn-confirm-save-file').addEventListener('click', () => {
        saveFile(document.getElementById('save-filename').value, editor.getValue())
        bootstrap.Modal.getInstance(document.getElementById('save-file-modal')).hide()
    })
    document.getElementById('btn-load-sourcecode').addEventListener('click', () => {
        document.getElementById('file-input').click()
    })
    document.getElementById('file-input').addEventListener('change', function (event) {
        const file = event.target.files[0]
        if (!file) return

        if (file.type !== "text/plain" && !file.name.endsWith('.txt')) {
            // Show error modal
            document.getElementById('error-modal-body').textContent = "Bitte wähle eine Textdatei (.txt) aus."
            var errorModal = new bootstrap.Modal(document.getElementById('error-modal'))
            errorModal.show()
            return
        }

        const reader = new FileReader()
        reader.onload = function (e) {
            editor.setValue(e.target.result)
        }
        reader.readAsText(file)
    })

    // example code button
    document.getElementById('example-code-modal').addEventListener('shown.bs.modal', () => {
        if (editorExampleCode == undefined) {
            editorExampleCode = CodeMirror.fromTextArea(document.getElementById('example-code-editor'), {
                lineNumbers: true,
                mode: "objectslang",
                readOnly: 'nocursor'
            })
            editorExampleCode.setValue(generateExampleCode())
        }
    })
    document.getElementById('btn-insert-example-code').addEventListener('click', () => editor.setValue(editor.getValue() + generateExampleCode() + '\n'))

    // expert mode explanation
    document.getElementById('expert-mode-modal').addEventListener('shown.bs.modal', () => {
        if (editorExpertModeExample == undefined) {
            editorExpertModeExample = CodeMirror.fromTextArea(document.getElementById('expert-mode-example-editor'), {
                lineNumbers: true,
                mode: "objectslang",
                readOnly: 'nocursor'
            })
            editorExpertModeExample.setSize(null, 'auto')
            editorExpertModeExample.setValue(generateExpertModeExampleCode())
        }
    })
    document.getElementById('btn-insert-expert-mode-example').addEventListener('click', () => {
        var code = editor.getValue()
        if (code != '' && !code.endsWith('\n'))
            code += '\n'
        editor.setValue(code + generateExpertModeExampleCode() + '\n')
    })

}, false)


/**
 * Shows example code inside the editor. Example code is added at the end of existing code.
 */
function generateExampleCode() {
    var exampleCode = 'k1:KREIS\nk1.FüllfarbeSetzen("blau")\n\nr1:RECHTECK\nr1.PositionSetzen(250, 100)'
    return exampleCode
}

/**
 * Example code for the repeat command, shown in the expert mode explanation.
 */
function generateExpertModeExampleCode() {
    return 'ball:KREIS\nwiederhole 5 mal:\n    ball.NachRechtsBewegen(50)\nendewiederhole'
}

/**
 * Enables or disables autocompletion, depending on the parameter value.
 * 
 * @param {boolean} enabled 
 */
function toggleAutocompletion(enabled) {
    if (enabled) {
        editor.addKeyMap({ 'Ctrl-Space': 'autocomplete' })
    } else {
        editor.removeKeyMap('Ctrl-Space')
    }
}

/**
 * Clears all elements and re-runs the whole code.
 */
function runCode(onComplete = null) {
    // remove elements
    runner.clearObjects()
    clearObjectCards()
    // remove error marking
    popovers.forEach(p => {
        try {
            p.dispose()
        } catch (error) {
            console.log(error)
        }
    })
    popovers = []
    clearLineBackgrounds()
    runner.setLines(editor.getValue().split('\n'))
    var result = runner.runCode(setSyntaxError, setSemanticError, setActiveLine, null, redrawCanvas, onComplete)
    if (result === -1 && onComplete) {
        onComplete()
    }
}

/**
 * Updates the DOM object representing a shape.
 * Every shape is represented by a canvas object on which the shape is drawn.
 * This method re-draws the shape on the canvas using all updated attribute values.
 * 
 * @param {SHAPE} shape The shape which the DOM object is representing
 */
/*
function updateDOMObject(shape) {

    

    var element = document.getElementById(shape.instanceName)
    element.style.top = (shape.y - shape.h) + 'px'
    element.style.left = shape.x + 'px'
    element.width = shape.w
    element.height = shape.h
    var context = element.getContext('2d')
    context.clearRect(0, 0, element.width, element.height)
    context.fillStyle = shape.fillColor
    context.strokeStyle = shape.lineColor
    context.lineWidth = shape.lineWidth
    context.lineJoin = 'milter'
    if (shape.type == 'triangle') {
        // define points
        var points = [
            [0, shape.h],
            [shape.w, shape.h],
            [shape.w / 2, 0],
            [0, shape.h]
        ]
        // fill the area of the triangle
        drawShape(context, points, 'fill')

        // this is a "don't touch - it works" code fragment
        context.globalCompositeOperation = 'source-over'
        drawShape(context, points, 'stroke', shape.lineStyle)
        context.globalCompositeOperation = 'destination-in'
        drawShape(context, points, 'fill')
        // "dont't touch - it works" end
    } else if (shape.type == 'circle') {
        element.style.top = (shape.y - shape.w / 2) + 'px'
        element.style.left = (shape.x - shape.w / 2) + 'px'
        context.beginPath()
        context.arc(shape.w / 2, shape.h / 2, shape.w / 2, 0, 2 * Math.PI, false)
        context.fill()
        context.lineWidth = context.lineWidth / 2
        context.beginPath()
        context.arc(shape.w / 2, shape.h / 2, shape.w / 2 - context.lineWidth / 2.0, 0, 2 * Math.PI, false)
        context.setLineDash(getLineDash(shape.lineStyle))
        context.stroke()
    } else if (shape.type == 'rectangle') {
        console.log(shape)
        context.fillRect(0, 0, shape.w, shape.h)
        context.setLineDash(getLineDash(shape.lineStyle))
        context.strokeRect(0, 0, shape.w, shape.h)
    }
    updateObjectCards(shape)
}
*/

/**
 * Helper function to define different line styles.
 * 
 * @param {*} context context to draw on, its line width determines the dash lengths
 * @param {*} lineStyle 
 * @returns 
 */
function getLineDash(context, lineStyle) {
    if (lineStyle == 'solid') {
        return []
    } else if (lineStyle == 'dashed') {
        return [2 * context.lineWidth, 2 * context.lineWidth]
    } else if (lineStyle == 'dotted') {
        return [0.5 * context.lineWidth, context.lineWidth]
    }
}

/**
 * Helper function to draw or stroke polygon shapes.
 * 
 * @param {*} context context to draw on
 * @param {*} points points of the polygon
 * @param {String} type 'fill' or 'stroke'
 * @param {String} lineStyle 'solid' (default), 'dashed' or 'dotted'
 */
function drawShape(context, points, type, lineStyle = 'solid') {
    context.beginPath()
    context.moveTo(points[0][0], points[0][1])
    for (var i = 1; i < points.length; i++) {
        context.lineTo(points[i][0], points[i][1])
    }
    context.closePath()
    if (type == 'fill') {
        context.fill()
    } else if (type == 'stroke') {
        context.setLineDash(getLineDash(context, lineStyle))
        context.stroke()
    }
}

/**
 * 
 * @param {*} shapesList List of shapes with their current state that are going to be drawn
 */
function redrawCanvas(shapesList) {
    var theCanvas = document.getElementById('the-canvas')
    // Set canvas drawing surface to match displayed size for pixel-perfect drawing
    var ctx = theCanvas.getContext('2d')
    var w = canvas.clientWidth, h = canvas.clientHeight
    ctx.clearRect(0, 0, w, h)
    ctx.save()

    // clear group outlines
    Array.from(document.getElementsByClassName('group-outline')).forEach((element) => element.remove())

    // Draw grid if enabled
    if (gridOn) {
        var gridColor = '#d0d0d0'
        var step = 50
        var ch = theCanvas.height
        var cw = theCanvas.width
        ctx.strokeStyle = gridColor
        ctx.lineWidth = 1
        ctx.beginPath()
        for (var i = 1; i < cw / step; i++) {
            ctx.moveTo(i * step, 0)
            ctx.lineTo(i * step, ch)
        }
        for (var i = 1; i < ch / step; i++) {
            ctx.moveTo(0, i * step)
            ctx.lineTo(cw, i * step)
        }
        ctx.stroke()
    }

    // Draw labels if enabled
    if (labelsOn) {
        var labelColor = '#d0d0d0'
        var step = 50
        var ch = theCanvas.height
        var cw = theCanvas.width
        ctx.fillStyle = labelColor
        ctx.font = '8pt sans-serif'
        for (var i = 0; i < cw / step; i++) {
            ctx.fillText((i * step), i * step + 2, 10)
        }
        for (var i = 1; i < ch / step; i++) {
            ctx.fillText((i * step), 2, i * step + 10)
        }
    }

    // shapes may have changed since they were added to a group
    shapesList.filter((shape) => shape.type == 'group').forEach((group) => group.updateDimensions())

    shapesList.forEach((shape) => {
        ctx.fillStyle = shape.fillColor
        ctx.strokeStyle = shape.lineColor
        ctx.lineWidth = shape.lineWidth
        ctx.lineJoin = 'milter'
        if (shape.type == 'triangle') {
            // define points, offset by shape position
            var offsetX = shape.x
            var offsetY = shape.y - shape.h
            var points = [
                [offsetX + 0, offsetY + shape.h],
                [offsetX + shape.w, offsetY + shape.h],
                [offsetX + shape.w / 2, offsetY + 0],
                [offsetX + 0, offsetY + shape.h]
            ]
            // fill the area of the triangle
            drawShape(ctx, points, 'fill')
            // draw stroke
            drawShape(ctx, points, 'stroke', shape.lineStyle)
        } else if (shape.type == 'circle') {
            ctx.beginPath()
            ctx.arc(shape.x, shape.y, shape.w / 2, 0, 2 * Math.PI, false)
            ctx.setLineDash(getLineDash(ctx, shape.lineStyle))
            ctx.stroke()
            ctx.fill()
            /*
            context.lineWidth = context.lineWidth / 2
            context.beginPath()
            context.arc(shape.w / 2, shape.h / 2, shape.w / 2 - context.lineWidth / 2.0, 0, 2 * Math.PI, false)
            context.setLineDash(getLineDash(shape.lineStyle))
            context.stroke()
            */
        } else if (shape.type == 'rectangle') {
            ctx.fillRect(shape.x, shape.y - shape.h, shape.w, shape.h)
            ctx.setLineDash(getLineDash(ctx, shape.lineStyle))
            ctx.strokeRect(shape.x, shape.y - shape.h, shape.w, shape.h)
        } else if (shape.type == 'group' && shape.w > 0 && shape.h > 0) {
            // place a div on top of the canvas instead of drawing to it so you can toggle visibility on hover
            var groupMarking = document.getElementById('group-' + shape.instanceName)
            if (!groupMarking) {
                groupMarking = document.createElement('div')
                groupMarking.id = 'group-' + shape.instanceName
                groupMarking.classList.add('group-outline')
                groupMarking.classList.add('hidden')
                groupMarking.style.border = '2px dashed #6c6c6c'
                theCanvas.parentElement.appendChild(groupMarking)
            }
            
            // the canvas fills its parent element, so canvas coordinates can be used directly
            groupMarking.style.position = 'absolute'
            // keep hover events on the canvas
            groupMarking.style.pointerEvents = 'none'
            var offset = 10
            groupMarking.style.left = (shape.x - offset) + 'px'
            groupMarking.style.top = (shape.y - shape.h - offset) + 'px'
            groupMarking.style.width = (shape.w + 2*offset) + 'px'
            groupMarking.style.height = (shape.h + 2*offset) + 'px'
            
        }

        updateObjectCards(shape)
    })
    updateObjectDiagram(shapesList)

    ctx.restore()
}

/**
 * Arranges the object cards as trees: the members of a group are placed below the card of the group.
 * Nodes are only moved if their group has changed. The connecting lines are drawn by CSS.
 * 
 * @param {*} shapesList List of shapes with their current state. All object cards must already exist.
 */
function updateObjectDiagram(shapesList) {
    shapesList.forEach((shape) => {
        var node = document.getElementById('object-node-' + shape.instanceName)
        var parent = shape.group == null
            ? document.getElementById('object-diagram')
            : document.getElementById('object-members-' + shape.group.instanceName)
        if (node.parentElement != parent) {
            parent.append(node)
        }
    })
}

/**
 * Updates the object card corresponding to a shape.
 * If it is a new object, an object card is created and added to the object cards view.
 * If it is an existing object, the existing object card gets updated.
 * @param {SHAPE} shape 
 */
function updateObjectCards(shape) {
    var objectCard = document.getElementById('object-card-' + shape.instanceName)
    if (objectCard == undefined) {
        // create new object card
        var node = document.createElement('div')
        node.id = 'object-node-' + shape.instanceName
        node.classList.add('object-node')
        var element = document.createElement('div')
        element.id = 'object-card-' + shape.instanceName
        element.classList.add('object-card')
        element.classList.add('d-flex')
        element.classList.add('flex-column')
        var headerElement = document.createElement('div')
        headerElement.classList.add('object-card-header')
        headerElement.innerHTML = shape.instanceName + ' : ' + shape.constructor.name
        element.append(headerElement)
        if (shape.type == 'group') {
            // empty groups do not have an outline
            element.addEventListener('mouseover', () => document.getElementById('group-' + shape.instanceName)?.classList.remove('hidden'))
            element.addEventListener('mouseleave', () => document.getElementById('group-' + shape.instanceName)?.classList.add('hidden'))
        }
        node.append(element)
        if (shape.type == 'group') {
            node.classList.add('object-node-group')
            var membersElement = document.createElement('div')
            membersElement.id = 'object-members-' + shape.instanceName
            membersElement.classList.add('object-members')
            node.append(membersElement)
        }
        document.getElementById('object-diagram').append(node)
    }

    objectCard = document.getElementById('object-card-' + shape.instanceName)
    updateAttributes(shape)

    /**
     * Updates the attributes inside the object card by removing and re-adding them
     * 
     * @param {SHAPE} shape The shape object of which the attributes are getting updated 
     */
    function updateAttributes(shape) {
        var objectCardHeader = objectCard.firstChild
        objectCard.innerHTML = ''
        objectCard.append(objectCardHeader)

        var attributesList = getAttributes(shape.constructor.name)
        for (var i = 0; i < attributesList.length; i++) {
            var attr = attributesList[i]
            if (attr.name.length > 0) {
                var attributeElement = document.createElement('div')
                var quotes = ''
                if (attr.type == 'string') {
                    quotes = '"'
                }
                var value = shape[attr.name2]
                if (shape.constructor.name == 'KREIS' && attr.name == 'radius') {
                    value = shape['w'] / 2
                }
                if (attr.name.includes('farbe')) {
                    for (var n in globalColorNames) {
                        if (globalColorNames[n] == value) {
                            value = n
                        }
                    }
                } else if (attr.name.includes('art')) {
                    for (var n in globalLineStyleNames) {
                        if (globalLineStyleNames[n] == value) {
                            value = n
                        }
                    }
                }
                attributeElement.innerHTML = attr.name + ' = ' + quotes + value + quotes
                objectCard.append(attributeElement)
            }
        }
    }

    /**
     * Returns the attributes (display names, internal names and types) of the given shape
     * @param {*} sn Class name of the shape
     * @return A list of attributes of the given shape. Each list item consists of the three propoerties name, name2 and type.
     */
    function getAttributes(sn) {
        for (var i = 0; i < globalClassesList.length; i++) {
            if (globalClassesList[i].name == sn) {
                return globalClassesList[i].attributes
            }
        }
        return null
    }

    /**
     * Returns the data type of a given attribute and a given shape
     * @param {*} sn Class name of the shape
     * @param {*} a Attribute name
     */
    function getType(sn, a) {
        for (var elmt in globalClassesList) {
            if (elmt.name == sn) {
                for (var att in elmt.attributes) {
                    if (att.name2 == a) {
                        return att.type
                    }
                }
            }
        }
        return null
    }
}

/**
 * Removes all the object cards. This must be called everytime the code is run.
 */
function clearObjectCards() {
    document.getElementById('object-diagram').innerHTML = ''
}

/**
 * Removes the background styles for each line in the editor.
 */
function clearLineBackgrounds() {
    for (var i = 0; i < editor.lineCount(); i++) {
        editor.removeLineClass(i, "background")
    }
}

/**
 * Marks the given line as active.
 * 
 * @param {number} lineNumber The number of the line that will be marked as active.
 */
function setActiveLine(lineNumber) {
    // remove active line marking
    clearLineBackgrounds()
    if (lineNumber >= 0)
        editor.addLineClass(lineNumber, "background", "active-line")
}

/**
 * Displays a syntax error popover for the given line.
 * 
 * @param {number} errorLine The number of the line where the syntax error occured.
 */
function setSyntaxError(errorLine) {
    editor.addLineClass(errorLine, "background", "error-line")
    console.log('Syntax error')

    displayPopover('<p>Fehler in dieser Zeile!<br>Hast du dich vertippt?</p><div class="text-center"><small><i>Anklicken zum Schließen</i></small></div>')
}

/**
 * Displays a semantics error popover for the given line.
 * 
 * @param {number} errorLine The number of the line where the semantics error occured.
 * @param {string} error The text of the error that explains the semantics error to the user.
 */
function setSemanticError(errorLine, error) {
    editor.addLineClass(errorLine, "background", "error-line")
    console.log('Semantics error')

    displayPopover('<p>' + error.germanText + '<br>Hast du dich vertippt?</p><div class="text-center"><small><i>Anklicken zum Schließen</i></small></div>')
}

/**
 * Displays a Popover showing the error message provided
 * 
 * @param {string} content HTML content of the error message
 */
function displayPopover(content) {
    var popover = new bootstrap.Popover(document.getElementsByClassName('error-line')[0], {
        'html': true,
        'content': content,
        'placement': 'bottom',
        'animation': false,
    })
    popover.show()
    popovers.push(popover)
    document.getElementsByClassName('popover')[0].addEventListener('click', () => {
        popover.dispose()
    })
}

/**
 * Saves the given data to a txt file with the given name.
 * 
 * @param {*} filename name of the txt file
 * @param {*} data data to be saved
 * @returns 
 */
function saveFile(filename, data) {
    filenameInput = document.getElementById('save-filename')

    if (!filename.trim()) {
        filenameInput.classList.add('is-invalid');
        return
    } else {
        filenameInput.classList.remove('is-invalid');
    }

    filename += ".txt"

    const blob = new Blob([data], { type: 'text/plain' });
    if (window.navigator.msSaveOrOpenBlob) {
        window.navigator.msSaveBlob(blob, filename);
    }
    else {
        const elem = window.document.createElement('a');
        elem.href = window.URL.createObjectURL(blob);
        elem.download = filename;
        document.body.appendChild(elem);
        elem.click();
        document.body.removeChild(elem);
    }
}

/**
 * Re-runs the code and saves a video of the canvas content afterwards.
 */
function recordVideo() {

    var videoStream = canvas.captureStream(30)
    var mimeType = 'video/mp4';
    if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'video/webm';
        console.log('MP4 not supported for canvas capture, falling back to WebM');
    }
    var mediaRecorder = new MediaRecorder(videoStream, { mimeType: mimeType })

    var chunks = []
    mediaRecorder.ondataavailable = function (e) {
        chunks.push(e.data);
    }

    mediaRecorder.onstop = function (e) {
        var blob = new Blob(chunks, { 'type': mimeType })
        chunks = []
        var videoURL = URL.createObjectURL(blob)
        const elem = document.createElement('a');
        elem.href = videoURL;
        elem.download = 'recorded-video.' + mimeType.split('/')[1];
        document.body.appendChild(elem);
        elem.click();
        document.body.removeChild(elem);
    }

    mediaRecorder.start()
    runCode(() => mediaRecorder.stop())
}
class SHAPE {
    x = 100
    y = 100
    w = 150
    h = 100
    fillColor = 'red'
    lineColor = 'black'
    lineWidth = 4
    lineStyle = 'solid'
    type = undefined
    // the group this shape belongs to
    group = null

    constructor(instanceName) {
        this.instanceName = instanceName
    }

    füllfarbesetzen(f) {
        this.fillColor = globalColorNames[f]
    }

    linienstärkesetzen(s) {
        this.lineWidth = s
    }

    linienfarbesetzen(f) {
        this.lineColor = globalColorNames[f]
    }

    linienartsetzen(a) {
        this.lineStyle = globalLineStyleNames[a]
    }

    nachrechtsbewegen(d) {
        this.x += d
    }

    nachlinksbewegen(d) {
        this.x -= d
    }

    nachobenbewegen(d) {
        this.y -= d
    }

    nachuntenbewegen(d) {
        this.y += d
    }

    /**
     * Returns the edges of the shape on the canvas. (x, y) is the bottom left corner.
     */
    getBounds() {
        return { left: this.x, right: this.x + this.w, top: this.y - this.h, bottom: this.y }
    }
}

class KREIS extends SHAPE {

    constructor(instanceName) {
        super(instanceName)
        this.w = 50
        this.h = 50
        this.y = 150
        this.x = 100
        this.type = 'circle'
    }

    // (x, y) is the center of a circle
    getBounds() {
        const r = this.w / 2
        return { left: this.x - r, right: this.x + r, top: this.y - r, bottom: this.y + r }
    }

    radiussetzen(r) {
        this.w = r*2
        this.h = r*2
        this.mittelpunktsetzen(this.x, this.y)
    }

    mittelpunktsetzen(x, y) {
        this.x = x
        this.y = y
    }

    füllfarbesetzen(f) {
        this.fillColor = globalColorNames[f]
        this.mittelpunktsetzen(this.x, this.y)
    }
}

class RECHTECK extends SHAPE {

    constructor(instanceName) {
        super(instanceName)
        this.x = 150
        this.y = 150
        this.fillColor = 'blue'
        this.type = 'rectangle'
    }
    
    breitesetzen(b) {
        this.w = b
    }

    längesetzen(l) {
        this.h = l
    }

    positionsetzen(x, y) {
        this.x = x
        this.y = y
    }

}

class DREIECK extends SHAPE {
    constructor(instanceName) {
        super(instanceName)
        this.w = 150
        this.h = 100
        this.y = 200
        this.x = 150
        this.fillColor = 'green'
        this.type = 'triangle'

        // used to create the DOM element
        this.baseLength = 100
    }
    
    breitesetzen(b) {
        this.w = b
    }

    höhesetzen(h) {
        this.h = h
    }

    positionsetzen(x, y) {
        this.x = x
        this.y = y
    }
}


class GRUPPE {
    x = undefined
    y = undefined
    w = undefined
    h = undefined
    shapesList = []
    type = 'group'
    // the group this group belongs to
    group = null

    constructor(instanceName) {
        this.instanceName = instanceName
    }

    nachrechtsbewegen(s) {
        this.moveBy(s, 0)
    }

    nachlinksbewegen(s) {
        this.moveBy(-s, 0)
    }

    nachobenbewegen(s) {
        this.moveBy(0, -s)
    }

    nachuntenbewegen(s) {
        this.moveBy(0, s)
    }

    /**
     * Adds an object to the group. An object can only be part of a single group and a group must not
     * contain itself (directly or indirectly). Violations are reported by the semantics check before
     * the code is run, so they are just ignored here.
     */
    objektaufnehmen(name) {
        let o = runner.shapesList.find((instance) => instance.instanceName == name)
        if (o && o.group == null && !this.isInside(o)) {
            this.shapesList.push(o)
            o.group = this
        }
        this.updateDimensions()
    }

    objektentfernen(name) {
        let o = this.shapesList.find((shape) => shape.instanceName == name)
        if (o) {
            this.shapesList = this.shapesList.filter(shape => shape !== o)
            o.group = null
        }
        this.updateDimensions()
    }

    /**
     * Checks if this group is the given shape or is contained in it (directly or indirectly).
     */
    isInside(shape) {
        for (let g = this; g != null; g = g.group) {
            if (g === shape) return true
        }
        return false
    }

    /**
     * Moves all shapes of the group. Positive values move to the right / down.
     */
    moveBy(dx, dy) {
        for (const shape of this.getShapes()) {
            shape.x += dx
            shape.y += dy
        }
        this.updateDimensions()
    }

    /**
     * Returns every drawable shape of the group exactly once, including the shapes of nested groups.
     */
    getShapes(visited = new Set()) {
        visited.add(this)
        for (const shape of this.shapesList) {
            if (visited.has(shape)) continue
            if (shape.type == 'group') {
                shape.getShapes(visited)
            } else {
                visited.add(shape)
            }
        }
        return [...visited].filter(shape => shape.type != 'group')
    }

    /**
     * Sets position (bottom left corner) and size of the group to the bounding box of its shapes.
     */
    updateDimensions() {
        const shapes = this.getShapes()
        if (shapes.length == 0) {
            this.x = this.y = this.w = this.h = 0
            return
        }

        const boxes = shapes.map(shape => shape.getBounds())
        const left = Math.min(...boxes.map(b => b.left))
        const right = Math.max(...boxes.map(b => b.right))
        const top = Math.min(...boxes.map(b => b.top))
        const bottom = Math.max(...boxes.map(b => b.bottom))

        this.x = left
        this.y = bottom
        this.w = right - left
        this.h = bottom - top
    }
}

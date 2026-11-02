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

    constructor(instanceName) {
        this.instanceName = instanceName
    }

    nachrechtsbewegen(s) {
        this.x += s
        this.shapesList.forEach((shape) => shape.positionsetzen(shape.x + s, shape.y))
    }

    nachlinksbewegen (s) {
        this.x -= s
        this.shapesList.forEach((shape) => shape.positionsetzen(shape.x - s, shape.y))
    }

    nachobenbewegen(s) {
        this.y -= s
        this.shapesList.forEach((shape) => shape.positionsetzen(shape.x , shape.y - s))
    }

    nachuntenbewegen(s) {
        this.y += s
        this.shapesList.forEach((shape) => shape.positionsetzen(shape.x , shape.y - s))
    }

    objektaufnehmen(name) {
        let o = runner.shapesList.find((instance) => instance.instanceName == name)
        this.shapesList.push(o)

        this.updateDimensions()
    }

    objektentfernen(name) {
        this.shapesList = this.shapesList.filter(shape => shape.instanceName !== name)
        this.updateDimensions()
    }

    updateDimensions() {
        let minX = Infinity
        for (const shape of this.shapesList) {
            minX = Math.min(minX, shape.x)
        }
        this.x = minX
        if (this.x == Infinity) {
            this.x = 0
        }

        let maxX = -Infinity
        for (const shape of this.shapesList) {
            maxX = Math.max(maxX, shape.x+shape.w)
        }
        this.w = maxX - minX
        if (this.w == -Infinity) {
            this.w = 0
        }

        let maxY = -Infinity
        for (const shape of this.shapesList) {
            maxY = Math.max(maxY, shape.y)
        }
        this.y = maxY
        if (this.y == -Infinity) {
            this.y = 0
        }

        let minY = Infinity
        for (const shape of this.shapesList) {
            minY = Math.min(minY, shape.y-shape.h)
        }
        this.h = maxY - minY
        if (this.h == -Infinity) {
            this.h = 0
        }
    }
}
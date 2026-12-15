class InvalidInputCharacterError extends Error {
    constructor(lineNumber, lineText, charNumber) {
        super('Invalid input character: ' + lineText + ' (character ' + charNumber + ')')
        this.lineNumber = lineNumber
        this.lineText = lineText
        this.charNumber = charNumber
    }
}

class NoSuchClassError extends Error {
    constructor(lineNumber, className) {
        super('Unknown class name in line ' + lineNumber + ': ' + className)
        this.lineNumber = lineNumber
        this.className = className
        this.germanText = 'Die Klasse <b><i>' + className +  '</i></b> existiert nicht!'
    }
}

class NoSuchInstanceError extends Error {
    constructor(lineNumber, instanceName) {
        super('No such instance: ' + instanceName)
        this.instanceName = instanceName
        this.lineNumber = lineNumber
        this.germanText = 'Das Objekt <b><i>' + instanceName + '</i></b> existiert nicht!'
    }
}

class DuplicateInstanceError extends Error {
    constructor(lineNumber, instanceName) {
        super('Duplicate instance: ' + instanceName)
        this.instanceName = instanceName
        this.lineNumber = lineNumber
        this.germanText = 'Das Objekt <b><i>' + instanceName + '</i></b> wurde bereits erzeugt!'
    }
}

class NoSuchMethodError extends Error {
    constructor(lineNumber, methodName) {
        super('No such method: ' + methodName)
        this.methodName = methodName
        this.lineNumber = lineNumber
        this.germanText = 'Die Methode <b><i>' + methodName + '</i></b> existiert nicht!'
    }
}

class WrongArgumentCountError extends Error {
    constructor(lineNumber, methodName) {
        super('Wrong number of arguments in method: ' + methodName)
        this.methodName = methodName
        this.lineNumber = lineNumber
        this.germanText = 'Die Methode <b><i>' + methodName + '</i></b> benötigt weniger oder mehr Werte!'
    }
}

class AlreadyInGroupError extends Error {
    constructor(lineNumber, objectName, groupName) {
        super('Object ' + objectName + ' is already part of group ' + groupName)
        this.objectName = objectName
        this.groupName = groupName
        this.lineNumber = lineNumber
        this.germanText = 'Das Objekt <b><i>' + objectName + '</i></b> gehört bereits zur Gruppe <b><i>' + groupName + '</i></b>!'
    }
}

class CyclicGroupError extends Error {
    constructor(lineNumber, groupName, objectName) {
        super('Group ' + groupName + ' cannot contain ' + objectName + ' (cycle)')
        this.groupName = groupName
        this.objectName = objectName
        this.lineNumber = lineNumber
        if (groupName == objectName) {
            this.germanText = 'Die Gruppe <b><i>' + groupName + '</i></b> kann sich nicht selbst aufnehmen!'
        } else {
            this.germanText = 'Die Gruppe <b><i>' + groupName + '</i></b> kann <b><i>' + objectName + '</i></b> nicht aufnehmen, weil sie selbst in <b><i>' + objectName + '</i></b> enthalten ist!'
        }
    }
}

class MyIllegalArgumentError extends Error {
    constructor(lineNumber, methodName, argument, datatype) {
        if (datatype === undefined) {
            // value not allowed
            super('Wrong argument value in method: ' + methodName + ' (argument ' + argument + ' is not allowed)')
            this.germanText = 'Der Wert <b><i>' + argument +'</i></b> in der Methode <b><i>' + methodName + '</i></b> ist nicht erlaubt!'
        } else {
            // value must be a number
            super('Wrong datatype in method: ' + methodName + ' (argument: ' + argument + ' must be ' + datatype + ')')
            this.germanText = 'Der Wert <b><i>' + argument +'</i></b> in der Methode <b><i>' + methodName + '</i></b> ist keine Zahl!'
        }
        this.methodName = methodName
            this.lineNumber = lineNumber
    }
}

class IllegalIdentifierError extends Error {
    constructor(lineNumber, instanceName) {
        super('Illegal instance name: ' + instanceName)
        this.instanceName = instanceName
        this.lineNumber = lineNumber
        this.germanText = '<b><i>' + instanceName + '</i></b> darf nicht als Objektbezeichner verwendet werden!'
    }
}

class ExpertModeRequiredError extends Error {
    constructor(lineNumber) {
        super('Repeat command requires expert mode')
        this.lineNumber = lineNumber
        this.germanText = 'Der Befehl <b><i>wiederhole</i></b> funktioniert nur im Experten-Modus. Du kannst ihn in den Einstellungen einschalten.'
    }
}

class IllegalRepeatCountNumber extends Error {
    constructor(lineNumber, repeatCount) {
        super('Illega repeat count: ' + repeatCount)
        this.lineNumber = lineNumber
        this.germanText = '<b><i>' + repeatCount + '</i></b> ist keine gültige Anzahl an Wiederholungen!'
    }
}
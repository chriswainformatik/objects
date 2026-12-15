[🇬🇧 Switch to English version](README.en.md)

# Objects!
## **Objektorientierung mit Grafikobjekten**

[![GitHub Release](https://img.shields.io/github/v/release/chriswainformatik/objects?color=blue&style=flat-square)](https://github.com/chriswainformatik/objects/releases)
[![Live Demo](https://img.shields.io/badge/Demo-Launch_Objects!-brightgreen?style=flat-square&logo=github)](https://chriswainformatik.github.io/objects/)

Objects! ist ein browserbasiertes, didaktisches Werkzeug, das einen handlungsorientierten Zugang zu objektorientierten Sichtweisen und Notationsformen ermöglicht. Mit Objects! lassen sich per Textbefehl Grafikobjekte erzeugen und durch Methodenaufrufe manipulieren. Die Auswirkungen der Befehle können in einem Grafikfenster und an Objektkarten beobachtet werden.

![Objects! Screenshot](objects-screenshot.png)

---

## 🚀 Schnellstart

Objects! ohne Installation direkt im Browser ausprobieren:

**[Objects! Web App starten](https://chriswainformatik.github.io/objects/)**

---

## ✨ Key Features

- **Visuelle Zeichenfläche:** Macht Änderungen von Attributwerten graphisch sichtbar
- **Objektkarten:** Zeigen immer den aktuellen Zustand der Objekte an
- **Didaktische Syntax & Hilfestellung:**
  - `dach:DREIECK` — Instanziiert das Objekt `dach` der Klasse `DREIECK` und zeigt es an.
  - `dach.PositionSetzen(100, 200)` — Ändert die Attributwerte und aktualisiert die Position auf der Zeichenfläche.
  - `dach.NachRechtsBewegen(50)` — Verschiebt das Objekt um die angegebene Strecke (ebenso nach links, oben und unten).
- **Gruppen:** Objekte mit der Klasse `GRUPPE` zusammenfassen und gemeinsam bewegen.
  - `haus:GRUPPE` — Erzeugt eine leere Gruppe.
  - `haus.ObjektAufnehmen(dach)` / `haus.ObjektEntfernen(dach)` — Nimmt ein Objekt in die Gruppe auf bzw. entfernt es wieder. Gruppen können auch andere Gruppen enthalten.
  - Die Objektkarten werden als Objektdiagramm mit der Beziehung „enthält“ dargestellt. Der Umriss einer Gruppe erscheint, wenn der Mauszeiger über der Zeichenfläche oder der Objektkarte der Gruppe steht.
- **Experten-Modus:** Befehle mehrfach ausführen lassen. Der Modus wird in den Einstellungen eingeschaltet und dort mit einem Beispiel erklärt.
  ```
  ball:KREIS
  wiederhole 5 mal:
      ball.NachRechtsBewegen(50)
  endewiederhole
  ```
- **Integrierte Hilfe:** Alle verfügbaren Klassen, Attribute und Methoden in der Seitenleiste einblenden.
- **Intelligente Fehlerbehandlung:** Benutzerfreundliche Fehlermeldungen mit konkreten Hinweisen zur Behebung von Syntaxfehlern.
- **Bedien- & Entwicklerkomfort:**
  - Intelligente Code-Vervollständigung.
  - Ein- und ausblendbares Gitternetz und Zahlenwerte
  - Ausführungsgeschwindigkeit per Schieberegler einstellen, auch während das Programm läuft.
- **Speichern & Exportieren:**
  - Lokale Speicherung von Benutzereinstellungen im Browser.
  - Programme aus lokalen Dateien laden und in Dateien speichern.
  - Programmabläufe als Videodatei exportieren.

---

## 🛠️ Objects! selbst hosten

### Option 1: Manuelle Installation
1. Lade das neueste Release von der [Releases-Seite](https://github.com/chriswainformatik/objects/releases) herunter.
2. Entpacke das Archiv in einen Unterordner deines Webservers oder ein lokales Verzeichnis.
3. Für die lokale Nutzung: Öffne die Datei `index.html` direkt im Browser.

### Option 2: Installationsskript
**Linux / macOS:** Führe das Installationsskript über die Bash aus:
```bash
curl -sSL https://raw.githubusercontent.com/chriswainformatik/objects/main/install.sh | bash
```

**Windows:** Führe das Installationsskript in der PowerShell aus:
```powershell
irm https://raw.githubusercontent.com/chriswainformatik/objects/main/install.ps1 | iex
```

---

## 🗺️ Weitere geplante Features
 - [ ] Hinzufügen weiterer Methoden (z.B. animierte Bewegung)
 - [ ] Sichtbar bzw. unsichtbar setzen von Objekten
 - [ ] Bühnen-Objekt (z.B. zur Manipulation des Hintergrunds)
 - [ ] Weitere Kontrollstrukturen (z.B. bedingte Anweisungen)

---

Made with [Bootstrap](https://getbootstrap.com/) and [CodeMirror](https://codemirror.net/)

# Aufgabenliste

Eine einfache To-Do-Anwendung, um Aufgaben zu erfassen, zu erledigen und zu löschen.

## Funktionen

- Aufgaben mit Titel und Beschreibung hinzufügen
- Aufgaben als erledigt markieren
- Aufgaben löschen
- Offene und erledigte Aufgaben werden getrennt angezeigt
- Aufgaben werden im Browser gespeichert (`localStorage`) und bleiben nach einem Neuladen erhalten

## Technik

Reines HTML, CSS und JavaScript – kein Build-Prozess, keine Abhängigkeiten, kein Backend nötig.

## Anwendung lokal starten

**Option 1: Datei direkt öffnen**

Öffne die Datei `index.html` einfach im Browser (Doppelklick oder per Rechtsklick → "Öffnen mit").

**Option 2: Lokalen Webserver starten (empfohlen)**

Im Projektordner ausführen:

```bash
python3 -m http.server 8000
```

Anschließend im Browser aufrufen:

```
http://localhost:8000
```

Alternativ, falls Node.js installiert ist:

```bash
npx serve .
```

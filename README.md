# Simple CRM

Simple CRM ist eine Angular-Anwendung zur Verwaltung von Benutzern.

Benutzer können erstellt, in einer Übersicht angezeigt und über eine eigene Detailseite bearbeitet werden. Die Daten werden in Google Cloud Firestore gespeichert und automatisch in der Benutzeroberfläche aktualisiert.

## Funktionen

- Dashboard
- Benutzerübersicht
- Neue Benutzer erstellen
- Benutzerdetails über `/user/:id` anzeigen
- Name, E-Mail und Geburtsdatum bearbeiten
- Adresse bearbeiten
- Speicherung in Google Cloud Firestore
- Automatische Aktualisierung der angezeigten Daten
- Angular-Material-Dialoge, Cards und Menüs
- Ladeanzeige während des Speicherns

## Verwendete Technologien

- Angular 21
- Angular Material
- AngularFire
- Firebase
- Cloud Firestore
- TypeScript
- SCSS
- RxJS

## Voraussetzungen

Folgende Programme müssen installiert sein:

- Node.js
- npm
- Angular CLI

Angular CLI kann mit folgendem Befehl installiert werden:

```bash
npm install -g @angular/cli
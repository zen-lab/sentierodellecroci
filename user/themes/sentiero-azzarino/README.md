# Sentiero Azzarino Theme

Un tema GRAV dedicato al Sentiero delle Croci di Azzarino nella Lessinia veronese.

## Descrizione

Questo tema è stato specificamente progettato per il sito web del Sentiero delle Croci di Azzarino, un percorso escursionistico che attraversa le antiche contrade cimbre della Lessinia. Il tema combina funzionalità moderne con un design che riflette la storia e la cultura del territorio.

## Caratteristiche

### 🎨 Design
- **Responsive Design** - Ottimizzato per tutti i dispositivi
- **Schema colori tematico** - Ispirato ai colori della Lessinia
- **Typography** - Font Georgia per un aspetto elegante e leggibile
- **Animazioni fluide** - Transizioni CSS3 per un'esperienza utente migliore

### 🏗️ Layout
- **Hero Section** con statistiche dinamiche
- **Timeline interattiva** per il percorso
- **Gallerie fotografiche** responsive
- **Card system** per contenuti organizzati
- **Sezioni modulari** riutilizzabili

### 📱 Funzionalità
- **Navigazione mobile** con hamburger menu
- **Header sticky** che si nasconde/mostra durante lo scroll
- **Lightbox gallery** per le immagini
- **Smooth scrolling** per navigazione fluida
- **Form validation** client-side
- **Lazy loading** per le immagini

### 🔍 SEO & Performance
- **Schema.org markup** per i motori di ricerca
- **Open Graph** e Twitter Cards
- **Meta tags** ottimizzati
- **CSS/JS minificati** per performance
- **Immagini responsive** con srcset

## Installazione

### Requisiti
- GRAV CMS v1.7+
- Plugin Admin (raccomandato)
- Plugin Form (per i moduli di contatto)
- Plugin Email (per l'invio email)

### Installazione Manuale
1. Scarica il tema
2. Estrai nella cartella `user/themes/`
3. Rinomina la cartella in `sentiero-azzarino`
4. Attiva il tema nel pannello Admin o nel file `system.yaml`

### Installazione via GPM
```bash
bin/gpm install sentiero-azzarino
```

## Configurazione

### Configurazione Base
Modifica il file `user/config/site.yaml`:

```yaml
title: 'Il tuo titolo'
author:
  name: 'Il tuo nome'
  email: 'tua@email.com'
```

### Configurazione Tema
Modifica `user/config/themes/sentiero-azzarino.yaml`:

```yaml
hero_title: 'Il tuo titolo hero'
hero_subtitle: 'Il tuo sottotitolo'
primary_color: '#8B4513'
# ... altre opzioni
```

## Struttura delle Pagine

### Homepage
```yaml
---
title: 'Homepage'
template: home
hero: true
hero_title: 'Titolo Hero'
hero_subtitle: 'Sottotitolo'
stats:
  - number: 10
    label: 'esempio'
---
```

### Pagina Percorso
```yaml
---
title: 'Percorso'
trail_info:
  length: '10 km'
  duration: '3 ore'
  difficulty: 'E'
waypoints:
  - name: 'Punto 1'
    description: 'Descrizione'
---
```

### Pagina con Galleria
```yaml
---
title: 'Galleria'
gallery:
  - file: 'immagine1.jpg'
    caption: 'Didascalia'
  - file: 'immagine2.jpg'
    caption: 'Didascalia'
---
```

## Personalizzazione

### Colori
Modifica le variabili CSS in `css/sentiero.css`:

```css
:root {
    --primary-color: #8B4513;
    --secondary-color: #CD853F;
    --accent-color: #A0522D;
    /* ... */
}
```

### Template Personalizzati
Crea nuovi template nella cartella `templates/`:

```twig
{% extends 'partials/base.html.twig' %}

{% block content %}
    <!-- Il tuo contenuto -->
{% endblock %}
```

## Partial Inclusi

### Header
- Logo configurabile
- Navigazione responsive
- Menu mobile

### Hero
- Immagine di sfondo
- Titolo e sottotitolo
- Statistiche con icone
- Pulsanti CTA

### Timeline
- Waypoints del percorso
- Immagini e descrizioni
- Informazioni tecniche

### Gallery
- Griglia responsive
- Lightbox integrato
- Didascalie

### Footer
- Informazioni di contatto
- Link social
- Link utili
- Disclaimer

## JavaScript

### Funzionalità Incluse
- Menu mobile
- Header sticky
- Smooth scrolling
- Lightbox gallery
- Form validation
- Lazy loading
- Animazioni scroll

### Personalizzazione JS
Modifica `js/sentiero.js` per aggiungere funzionalità:

```javascript
// La tua funzione personalizzata
function myCustomFunction() {
    // Codice personalizzato
}

// Inizializza al caricamento DOM
document.addEventListener('DOMContentLoaded', myCustomFunction);
```

## Plugin Consigliati

### Essenziali
- **Admin** - Pannello di amministrazione
- **Form** - Gestione moduli
- **Email** - Invio email

### Opzionali
- **Sitemap** - Generazione sitemap XML
- **Feed** - Feed RSS
- **Archives** - Archivio contenuti
- **Breadcrumbs** - Breadcrumb navigation
- **SimpleSearch** - Ricerca semplice
- **SEO** - Ottimizzazioni SEO avanzate

## Browser Supportati

- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+
- Mobile Safari 12+
- Chrome Mobile 70+

## Performance

### Ottimizzazioni Incluse
- CSS minificato
- Lazy loading immagini
- Preload risorse critiche
- DNS prefetch
- Gzip compression ready

### Raccomandazioni
- Ottimizza le immagini (WebP quando possibile)
- Usa CDN per risorse statiche
- Abilita cache del browser
- Configura compressione server

## Accessibilità

### Caratteristiche
- Markup semantico
- Alt text per immagini
- Navigazione keyboard
- Contrasto colori WCAG AA
- Focus indicators
- Screen reader friendly

## Licenza

MIT License - Vedi file LICENSE per dettagli

## Crediti

### Sviluppo
- **Tema:** Sviluppato per il Sentiero delle Croci di Azzarino
- **GRAV CMS:** [getgrav.org](https://getgrav.org)
- **Font Awesome:** Icone utilizzate
- **Unsplash:** Immagini demo (sostituire con foto reali)

### Fonti Storiche
- Visit Lessinia
- Curatorium Cimbricum Veronense
- Parco Naturale Regionale della Lessinia
- Comune di Velo Veronese

## Supporto

Per supporto tecnico:
- **Issues:** GitHub Issues
- **Email:** support@example.com
- **Documentazione:** [link documentazione]

## Changelog

### v1.0.0
- Rilascio iniziale
- Hero section con statistiche
- Timeline percorso
- Gallerie fotografiche
- Template responsive
- SEO ottimizzato

---

**Questo tema è stato creato con passione per valorizzare il patrimonio culturale e naturale della Lessinia veronese.**
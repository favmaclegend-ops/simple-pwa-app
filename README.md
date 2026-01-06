# Simple PWA Todo App

A progressive web app example featuring a todo list that works offline.

## Features

- **Offline Support**: Full offline functionality with service worker caching
- **Installable**: Can be installed as a native-like app on mobile and desktop
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Local Storage**: Todos persist across sessions
- **Online/Offline Indicator**: Shows current connection status
- **Install Prompt**: Offers installation to users on supported browsers

## Getting Started

### Prerequisites
- Any modern web browser with PWA support

### Setup

1. Clone or download this project
2. Serve the files over HTTPS (PWAs require HTTPS in production)

#### Using Python's built-in server (for local testing):
```bash
cd simple-pwa-app
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

#### Using Node's http-server:
```bash
npm install -g http-server
http-server
```

### Testing the PWA

1. **Test Offline**: Open DevTools (F12) → Network → toggle offline mode
2. **Install App**: 
   - On Chrome: Click the install button that appears, or click the app icon in the address bar
   - On iPhone/iPad: Tap Share → "Add to Home Screen"
3. **Service Worker**: Check DevTools → Application → Service Workers to verify registration

## Project Structure

```
simple-pwa-app/
├── index.html          # Main HTML file
├── styles.css          # Styling
├── app.js              # Todo app logic
├── sw.js               # Service Worker
├── manifest.json       # PWA manifest
├── icon-192.png        # App icon (192x192)
├── icon-512.png        # App icon (512x512)
└── README.md           # This file
```

## PWA Components

### 1. Service Worker (sw.js)
- Handles offline caching
- Implements cache-first strategy
- Manages app updates

### 2. Web App Manifest (manifest.json)
- Defines app metadata
- Icons for installation
- Display settings

### 3. Responsive HTML (index.html)
- Viewport meta tags
- Theme color
- Favicon and apple-touch-icon

## Browser Support

- Chrome/Edge: Full PWA support
- Firefox: Service workers + manifest support
- Safari/iOS: Limited PWA support (no install prompt, but can add to home screen)

## Tips for Production

1. **HTTPS Required**: Deploy on HTTPS only
2. **Icons**: Create proper 192x192 and 512x512 PNG icons
3. **Screenshots**: Add screenshots in manifest for better install UX
4. **Manifest Validation**: Use https://www.pwabuilder.com to validate
5. **Testing**: Use Lighthouse in Chrome DevTools

## License

MIT

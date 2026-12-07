# QR Studio

A free, fully customizable QR code generator that runs entirely in your browser.

No ads. No redirects. No tracking. No account. No "dynamic QR codes" that die when a trial ends.

> This project was born out of frustration with sketchy QR code generators full of ads, forced redirections and poor customization options.

## Features

- **Multiple content types**: URL, text and other common formats
- **Design customization**: colors, contrast and styling options
- **Logo support**: add your own logo to the center of the QR code
- **Error correction levels**: choose the ECC level that fits your use case
- **Live preview**: the QR code updates in real time as you edit
- **Multiple export formats**: SVG, PNG, JPEG and WebP
- **Copy to clipboard**
- **100% client-side**: your data never leaves your browser
- **Static QR codes**: the content is encoded directly, with no third-party redirect

## Getting started

The JavaScript uses native ES modules, so the site must be served over HTTP(S). Opening `index.html` directly with `file://` will not work.

```bash
git clone https://github.com/AdrienRenggli/qr-codes.git
cd qr-studio

# Pick one:
npx serve .
python -m http.server 8000
```

Then open the local address shown in your terminal.

## Project structure

```
.
├── index.html              # Markup only
├── css/
│   └── components.css      # Custom styles
└── js/
    ├── main.js             # Entry point: wires handlers, first render
    ├── tailwind-config.js  # Tailwind configuration and font
    ├── state.js            # Application state
    ├── dom.js              # DOM element references
    ├── utils.js            # Content formatting, contrast helpers
    ├── renderer.js         # SVG QR code generation
    ├── render.js           # Preview updates
    ├── toast.js            # Notifications and warnings
    ├── export.js           # SVG/PNG/JPEG/WebP export, clipboard
    ├── actions.js          # Export, copy and reset actions
    ├── navigation-content.js  # Navigation and content input
    ├── error-correction.js    # Error correction level handling
    ├── design.js           # Design controls
    ├── logo.js             # Logo upload and placement
    └── settings.js         # General settings
```

Each JS module has a single responsibility, which keeps the code easy to read and extend.

## Tech stack

- Vanilla JavaScript (ES modules), no build step
- [Tailwind CSS](https://tailwindcss.com/) via CDN
- A QR code library loaded via CDN
- [Inter](https://rsms.me/inter/) font via CDN

Libraries and fonts are loaded from CDNs, so an internet connection is required on first load.

## Important: always test your QR code

After every download, a warning reminds you to **scan your QR code with a phone** and to try different readers and devices. Custom colors, low contrast and large logos can make a QR code unreadable, so always verify before printing or sharing.

## Privacy

Everything happens locally in your browser. The content you enter and the logos you upload are never sent to any server.

## AI disclosure

This project was built with the help of AI tools. The code has been reviewed and tested by a human, but bugs may remain. Issues and pull requests are welcome.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes
4. Open a pull request

## License

Licensed under the [MIT License](./LICENSE).
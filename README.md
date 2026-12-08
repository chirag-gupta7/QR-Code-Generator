# QR Code Generator

![QR Code Generator preview](./preview.png)

A comprehensive React-based QR Code Generator with advanced features for customization, batch generation, and more.

![React](https://img.shields.io/badge/React-18.2.0-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-4.7.4-blue?logo=typescript)
![License](https://img.shields.io/badge/license-MIT-green)

## 🚀 Live Demo

[View Live Demo](https://github.com/chirag-gupta7/QR-Code-Generator)

## Features

### Core Functionality
- **Text/URL Input**: Generate QR codes from any text or URL
- **Real-time Generation**: Instant QR code creation as you type
- **Large Display Area**: Clear visualization of generated QR codes

### Customization Options
- **Size Selection**: Choose from Small (200x200), Medium (400x400), or Large (800x800) pixels
- **Error Correction Levels**: L (Low), M (Medium), Q (Quartile), H (High)
- **Color Customization**: Custom foreground and background colors with hex value inputs
- **Logo Embedding**: Add your logo to the center of QR codes

### Advanced Features
- **Download Options**: Save as PNG or SVG format
- **Batch Generation**: Upload CSV files to generate multiple QR codes at once
- **QR Code History**: Local storage of recently generated codes with quick reuse
- **URL Shortener Integration**: Optional URL shortening before QR generation
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/chirag-gupta7/QR-Code-Generator.git
   cd QR-Code-Generator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```
   Or run the provided installation script:
   ```bash
   install.bat
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   Or use the start script:
   ```bash
   start.bat
   ```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

To create an optimized production build:
```bash
npm run build
```

## Usage

### Basic QR Code Generation
1. Enter your text or URL in the input field
2. Click "Generate QR Code"
3. Your QR code will appear in the display area
4. Use the download buttons to save as PNG or SVG

### Customization
- **Size**: Select from the dropdown in the options panel
- **Error Correction**: Choose the appropriate level based on your needs
- **Colors**: Use color pickers or enter hex values directly
- **Logo**: Upload an image file to embed in the QR code center

### Batch Generation
1. Prepare a CSV file with a column named 'text', 'url', or 'content'
2. Use the file upload in the options panel
3. Multiple QR codes will be generated automatically

### History
- Toggle the history section to view recently generated QR codes
- Click "Use" on any history item to regenerate that QR code
- Clear history when needed

## CSV Format for Batch Generation

Your CSV file should have one of these column headers:
- `text` - for general text content
- `url` - for URLs
- `content` - for any content type

Example CSV:
```csv
text
Hello World
https://example.com
Contact: john@example.com
```

## Technical Details

### Dependencies
- **React 18**: Modern React with hooks
- **QRCode.js**: QR code generation library
- **File-Saver**: File download functionality
- **PapaParse**: CSV parsing for batch generation

### Browser Support
- Chrome/Chromium 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## Error Correction Levels

| Level | Error Correction | Use Case |
|-------|------------------|----------|
| L     | ~7%             | Clean environments |
| M     | ~15%            | General use |
| Q     | ~25%            | Industrial environments |
| H     | ~30%            | Harsh conditions |

## File Formats

### PNG
- Raster format
- Good for digital use
- Smaller file sizes
- Fixed resolution

### SVG
- Vector format
- Scalable without quality loss
- Larger file sizes
- Perfect for print

## Logo Guidelines

For best results when embedding logos:
- Use square or circular logos
- Ensure good contrast with QR code
- Keep logos simple and recognizable
- Recommended size: at least 100x100 pixels

## Troubleshooting

### QR Code Not Scanning
- Increase error correction level
- Use higher contrast colors
- Ensure adequate size for scanning distance
- Remove logo if causing issues

### Performance Issues
- Reduce QR code size for faster generation
- Limit batch generation file size
- Clear history periodically

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Project Structure

## 👤 Author

**Chirag Gupta**
- GitHub: [@chirag-gupta7](https://github.com/chirag-gupta7)

## 📧 Support

For questions or issues, please create an issue in the [project repository](https://github.com/chirag-gupta7/QR-Code-Generator/issues).

## ⭐ Show your support

Give a ⭐️ if this project helped you!
│   └── index.html      # HTML template
├── src/                # Source files
│   ├── App.tsx         # Main application component
│   ├── App.css         # Application styles
│   ├── index.tsx       # Entry point
│   └── index.css       # Global styles
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
├── install.bat         # Windows installation script
├── setup.bat          # Windows setup script
└── start.bat          # Windows start script
```

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, please create an issue in the project repository.

import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { saveAs } from 'file-saver';
import Papa from 'papaparse';
import './App.css';

// Types
interface QRCodeOptions {
  width: number;
  errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
  color: {
    dark: string;
    light: string;
  };
}

interface HistoryItem {
  id: string;
  text: string;
  timestamp: number;
  options: QRCodeOptions;
  dataUrl: string;
}

const App: React.FC = () => {
  // State
  const [inputText, setInputText] = useState<string>('');
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  
  // QR Code Options
  const [qrOptions, setQrOptions] = useState<QRCodeOptions>({
    width: 400,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#000000',
      light: '#FFFFFF'
    }
  });

  // File input refs
  const csvFileRef = useRef<HTMLInputElement>(null);
  const logoFileRef = useRef<HTMLInputElement>(null);
  
  // Logo state
  const [logoImage, setLogoImage] = useState<string>('');
  const [showUrlShortener, setShowUrlShortener] = useState<boolean>(false);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('qr-history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('qr-history', JSON.stringify(history));
  }, [history]);

  // Generate QR Code with optional logo embedding
  const generateQRCode = async (text: string, options: QRCodeOptions = qrOptions) => {
    if (!text.trim()) return;
    
    setIsGenerating(true);
    
    try {
      let dataUrl = await QRCode.toDataURL(text, {
        width: options.width,
        errorCorrectionLevel: options.errorCorrectionLevel,
        color: options.color,
        margin: 2,
      });
      
      // If logo is provided, embed it in the center
      if (logoImage) {
        dataUrl = await embedLogoInQR(dataUrl, logoImage, options.width);
      }
      
      setQrCodeDataUrl(dataUrl);
      
      // Add to history
      const historyItem: HistoryItem = {
        id: Date.now().toString(),
        text,
        timestamp: Date.now(),
        options,
        dataUrl
      };
      
      setHistory((prev: HistoryItem[]) => [historyItem, ...prev.slice(0, 9)]); // Keep only last 10 items
      
    } catch (error) {
      console.error('Error generating QR code:', error);
      alert('Error generating QR code. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Embed logo in QR code
  const embedLogoInQR = async (qrDataUrl: string, logoDataUrl: string, qrSize: number): Promise<string> => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      
      canvas.width = qrSize;
      canvas.height = qrSize;
      
      const qrImg = new Image();
      qrImg.onload = () => {
        // Draw QR code
        ctx.drawImage(qrImg, 0, 0, qrSize, qrSize);
        
        const logoImg = new Image();
        logoImg.onload = () => {
          // Calculate logo size (about 20% of QR code size)
          const logoSize = qrSize * 0.2;
          const logoX = (qrSize - logoSize) / 2;
          const logoY = (qrSize - logoSize) / 2;
          
          // Draw white background circle for logo
          ctx.fillStyle = 'white';
          ctx.beginPath();
          ctx.arc(qrSize / 2, qrSize / 2, logoSize / 2 + 5, 0, 2 * Math.PI);
          ctx.fill();
          
          // Draw logo
          ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
          
          resolve(canvas.toDataURL());
        };
        logoImg.src = logoDataUrl;
      };
      qrImg.src = qrDataUrl;
    });
  };

  // Handle logo upload
  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setLogoImage(result);
    };
    reader.readAsDataURL(file);
  };

  // URL Shortener (placeholder - in real app, use service like bit.ly API)
  const shortenUrl = async (url: string): Promise<string> => {
    // This is a mock implementation
    // In a real app, you'd integrate with a URL shortening service
    if (url.length > 50) {
      return `short.ly/${Math.random().toString(36).substr(2, 8)}`;
    }
    return url;
  };

  // Handle URL shortening before QR generation
  const handleWithUrlShortening = async () => {
    if (!inputText.trim()) return;
    
    try {
      const isUrl = inputText.match(/^https?:\/\//);
      let textToEncode = inputText;
      
      if (isUrl && showUrlShortener) {
        textToEncode = await shortenUrl(inputText);
        setInputText(textToEncode); // Update the input field
      }
      
      generateQRCode(textToEncode);
    } catch (error) {
      console.error('Error shortening URL:', error);
      generateQRCode(inputText); // Fallback to original URL
    }
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    generateQRCode(inputText);
  };

  // Download QR Code as PNG
  const downloadPNG = () => {
    if (!qrCodeDataUrl) return;
    
    const link = document.createElement('a');
    link.href = qrCodeDataUrl;
    link.download = `qr-code-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Download QR Code as SVG
  const downloadSVG = async () => {
    if (!inputText.trim()) return;
    
    try {
      const svgString = await QRCode.toString(inputText, {
        type: 'svg',
        width: qrOptions.width,
        errorCorrectionLevel: qrOptions.errorCorrectionLevel,
        color: qrOptions.color,
        margin: 2,
      });
      
      const blob = new Blob([svgString], { type: 'image/svg+xml' });
      saveAs(blob, `qr-code-${Date.now()}.svg`);
    } catch (error) {
      console.error('Error generating SVG:', error);
      alert('Error generating SVG. Please try again.');
    }
  };

  // Handle CSV upload for batch generation
  const handleCSVUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      complete: (results) => {
        const data = results.data as Array<{ text?: string; url?: string; content?: string }>;
        
        data.forEach((row, index) => {
          const text = row.text || row.url || row.content || '';
          if (text.trim()) {
            setTimeout(() => {
              generateQRCode(text);
            }, index * 100); // Small delay between generations
          }
        });
      },
      error: (error) => {
        console.error('CSV parsing error:', error);
        alert('Error parsing CSV file. Please check the format.');
      }
    });
  };

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('qr-history');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>QR Code Generator</h1>
        <p>Generate custom QR codes with advanced options</p>
      </header>

      <div className="app-container">
        {/* Main Form */}
        <div className="main-section">
          <form onSubmit={handleSubmit} className="qr-form">
            <div className="input-group">
              <label htmlFor="text-input">Enter text or URL:</label>
              <textarea
                id="text-input"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter text, URL, or any content to generate QR code..."
                rows={3}
                className="text-input"
              />
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={showUrlShortener}
                  onChange={(e) => setShowUrlShortener(e.target.checked)}
                />
                Use URL shortener (for URLs)
              </label>
            </div>

            <button
              type="submit"
              disabled={!inputText.trim() || isGenerating}
              className="generate-btn"
              onClick={showUrlShortener ? handleWithUrlShortening : undefined}
            >
              {isGenerating ? 'Generating...' : 'Generate QR Code'}
            </button>
          </form>

          {/* QR Code Display */}
          <div className="qr-display">
            {qrCodeDataUrl ? (
              <div className="qr-result">
                <img src={qrCodeDataUrl} alt="Generated QR Code" className="qr-image" />
                <div className="download-buttons">
                  <button onClick={downloadPNG} className="download-btn">
                    Download PNG
                  </button>
                  <button onClick={downloadSVG} className="download-btn">
                    Download SVG
                  </button>
                </div>
              </div>
            ) : (
              <div className="qr-placeholder">
                <p>Your QR code will appear here</p>
              </div>
            )}
          </div>
        </div>

        {/* Options Panel */}
        <div className="options-panel">
          <h3>Options</h3>
          
          {/* Size Options */}
          <div className="option-group">
            <label>Size:</label>
            <select
              value={qrOptions.width}
              onChange={(e) => setQrOptions(prev => ({ ...prev, width: parseInt(e.target.value) }))}
              className="select-input"
            >
              <option value={200}>Small (200x200px)</option>
              <option value={400}>Medium (400x400px)</option>
              <option value={800}>Large (800x800px)</option>
            </select>
          </div>

          {/* Error Correction Level */}
          <div className="option-group">
            <label>Error Correction:</label>
            <select
              value={qrOptions.errorCorrectionLevel}
              onChange={(e) => setQrOptions(prev => ({ 
                ...prev, 
                errorCorrectionLevel: e.target.value as 'L' | 'M' | 'Q' | 'H' 
              }))}
              className="select-input"
            >
              <option value="L">Low (L)</option>
              <option value="M">Medium (M)</option>
              <option value="Q">Quartile (Q)</option>
              <option value="H">High (H)</option>
            </select>
          </div>

          {/* Color Options */}
          <div className="option-group">
            <label>Colors:</label>
            <div className="color-inputs">
              <div className="color-input-group">
                <label htmlFor="fg-color">Foreground:</label>
                <input
                  id="fg-color"
                  type="color"
                  value={qrOptions.color.dark}
                  onChange={(e) => setQrOptions(prev => ({
                    ...prev,
                    color: { ...prev.color, dark: e.target.value }
                  }))}
                  className="color-picker"
                />
                <input
                  type="text"
                  value={qrOptions.color.dark}
                  onChange={(e) => setQrOptions(prev => ({
                    ...prev,
                    color: { ...prev.color, dark: e.target.value }
                  }))}
                  className="hex-input"
                  placeholder="#000000"
                />
              </div>
              <div className="color-input-group">
                <label htmlFor="bg-color">Background:</label>
                <input
                  id="bg-color"
                  type="color"
                  value={qrOptions.color.light}
                  onChange={(e) => setQrOptions(prev => ({
                    ...prev,
                    color: { ...prev.color, light: e.target.value }
                  }))}
                  className="color-picker"
                />
                <input
                  type="text"
                  value={qrOptions.color.light}
                  onChange={(e) => setQrOptions(prev => ({
                    ...prev,
                    color: { ...prev.color, light: e.target.value }
                  }))}
                  className="hex-input"
                  placeholder="#FFFFFF"
                />
              </div>
            </div>
          </div>

          {/* Logo Embedding */}
          <div className="option-group">
            <label>Logo Embedding:</label>
            <input
              ref={logoFileRef}
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="file-input"
            />
            {logoImage && (
              <div className="logo-preview">
                <img src={logoImage} alt="Logo preview" className="logo-preview-img" />
                <button 
                  onClick={() => setLogoImage('')}
                  className="remove-logo-btn"
                  type="button"
                >
                  Remove Logo
                </button>
              </div>
            )}
            <small>Upload a logo to embed in the center of the QR code</small>
          </div>

          {/* Batch Generation */}
          <div className="option-group">
            <label>Batch Generation:</label>
            <input
              ref={csvFileRef}
              type="file"
              accept=".csv"
              onChange={handleCSVUpload}
              className="file-input"
            />
            <small>Upload CSV with 'text', 'url', or 'content' column</small>
          </div>
        </div>
      </div>

      {/* History Section */}
      <div className="history-section">
        <div className="history-header">
          <h3>Recent QR Codes</h3>
          <div className="history-controls">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="toggle-btn"
            >
              {showHistory ? 'Hide' : 'Show'} History
            </button>
            {history.length > 0 && (
              <button onClick={clearHistory} className="clear-btn">
                Clear History
              </button>
            )}
          </div>
        </div>

        {showHistory && (
          <div className="history-grid">
            {history.length === 0 ? (
              <p>No QR codes generated yet</p>
            ) : (
              history.map((item) => (
                <div key={item.id} className="history-item">
                  <img src={item.dataUrl} alt="QR Code" className="history-qr" />
                  <div className="history-info">
                    <p className="history-text">{item.text.substring(0, 50)}...</p>
                    <p className="history-date">
                      {new Date(item.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setInputText(item.text);
                      setQrOptions(item.options);
                      setQrCodeDataUrl(item.dataUrl);
                    }}
                    className="use-btn"
                  >
                    Use
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
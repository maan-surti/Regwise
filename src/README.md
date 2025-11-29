# Cyber Operations Dashboard

A professional, cinematic cyber-operations dashboard built for **simulation, visualization, and educational purposes only**. Features real-time streaming logs, PDF document processing, and a sleek dark-mode interface inspired by sci-fi command centers.

![Dashboard Type: Educational Demo](https://img.shields.io/badge/Type-Educational%20Demo-green)
![Status: Fully Functional](https://img.shields.io/badge/Status-Fully%20Functional-success)
![Backend: Mock/Simulated](https://img.shields.io/badge/Backend-Simulated-blue)

---

## 🎯 Purpose

This application demonstrates:
- **Real-time data streaming** visualization
- **Document processing** UI/UX patterns
- **System status monitoring** interfaces
- **Cyber-themed design** aesthetics

⚠️ **Important**: All operations are **simulated and fictional**. No real security operations, attacks, or harmful content.

---

## ✨ Features

### 1. **Real-Time Streaming Terminal**
- Matrix-style log feed with auto-scroll
- Color-coded message types (info, success, warning, error)
- Tag-based categorization (SYSTEM, EVENT, PARSER, etc.)
- Live/paused status indicators
- Smooth fade-in animations for new entries

### 2. **PDF Upload & Processing**
- Drag-and-drop file upload interface
- Visual upload progress indication
- Simulated PDF text extraction
- Document metadata display (filename, size, pages, timestamp)
- Scrollable extracted content preview

### 3. **System Status Indicators**
- **WebSocket Status**: Connected/Disconnected
- **Document Engine**: Ready/Processing/Idle
- **Data Stream**: Active/Idle
- LED-style animated indicators with color coding

### 4. **Control Panel**
- Start/Stop Simulation buttons
- Clear Terminal logs
- Restart Stream functionality
- Cyber console-styled buttons with neon effects

### 5. **Professional Design**
- Ultra-clean dark mode (#0c0c0c background)
- Neon accent colors (emerald #00ff88, cyan #00eaff)
- Subtle grid patterns and scanline overlays
- Smooth micro-animations
- Responsive layout (desktop-first, mobile-friendly)

### 6. **Side Navigation**
- Icon-based vertical sidebar
- Tabs: Dashboard, Documents, Settings, About
- Glow effects on hover and active states
- Mobile bottom navigation bar

---

## 🚀 Quick Start

### Installation

```bash
# No installation needed - runs in browser
# Simply open the application in your web browser
```

### Running the App

```bash
# If using a development server:
npm install
npm run dev

# Or with Yarn:
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📖 Usage Guide

### Starting a Simulation

1. Click **"START SIMULATION"** to begin the streaming log feed
2. Watch real-time events appear in the terminal
3. Status indicators will update to show active state

### Uploading Documents

1. Drag a PDF file into the upload zone (or click to browse)
2. Wait for processing (simulated 1.5s delay)
3. View extracted text in the Document Extraction panel
4. Check metadata (pages, upload time)

### Managing the Terminal

- **Stop Stream**: Pauses log streaming
- **Restart Stream**: Resumes streaming
- **Clear Logs**: Removes all terminal entries

---

## 🏗️ Architecture

### Frontend Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide Icons** - Icon library

### Project Structure

```
/
├── App.tsx                    # Main application component
├── components/
│   ├── Sidebar.tsx           # Navigation sidebar
│   ├── TerminalFeed.tsx      # Streaming log terminal
│   ├── PdfUploadZone.tsx     # File upload interface
│   ├── PdfPreview.tsx        # Document viewer
│   ├── StatusIndicator.tsx   # Status badges
│   └── ActionControls.tsx    # Control buttons
├── hooks/
│   └── useWebSocket.ts       # WebSocket simulation hook
├── services/
│   └── api.ts                # Mock API services
├── styles/
│   └── globals.css           # Global styles
└── BACKEND_GUIDE.md          # Backend implementation docs
```

### State Management

- **useWebSocket Hook**: Manages streaming log messages
- **App.tsx State**: Coordinates file uploads and processing
- **React useState**: Local component state

---

## 🔧 Technical Details

### WebSocket Simulation

```typescript
// Simulated events stream every 1.8 seconds
const events = [
  { tag: 'SYSTEM', message: 'STREAM_CONNECTED', type: 'success' },
  { tag: 'EVENT', message: 'SIM_EVENT_001 RECEIVED', type: 'info' },
  // ...
];
```

### PDF Processing Mock

```typescript
// Simulates 1.5s upload delay
await new Promise(resolve => setTimeout(resolve, 1500));

// Returns mock extracted text
return {
  success: true,
  extractedText: "...",
  metadata: { pages: X, uploadTime: "..." }
};
```

---

## 🎨 Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Background | `#0c0c0c` | Primary background |
| Emerald Green | `#00ff88` | Success, active states |
| Cyan | `#00eaff` | Accent, processing states |
| Yellow | `#fbbf24` | Warning, idle states |
| Red | `#ef4444` | Error, disconnected states |

### Typography

- **Monospace**: Terminal, log messages, technical text
- **Sans-serif**: Headers, labels, UI text

### Animations

- Fade-in slide for terminal entries
- Pulse for active indicators
- Glow effects on hover
- Smooth transitions (300ms)

---

## 🔐 Security & Safety

### This Application Is:

✅ **100% Safe** - No real security operations  
✅ **Educational Only** - For learning and demonstration  
✅ **Simulated Data** - All events are fictional  
✅ **Client-Side** - No backend required (mock services)

### This Application Does NOT:

❌ Perform actual hacking or attacks  
❌ Access real systems or networks  
❌ Collect or transmit sensitive data  
❌ Execute harmful code

---

## 🚢 Deployment

### Static Hosting (Recommended)

Deploy to:
- **Vercel** (Recommended)
- **Netlify**
- **GitHub Pages**
- **Cloudflare Pages**

### Build Command

```bash
npm run build
# Output: dist/
```

### Backend Integration

See [BACKEND_GUIDE.md](./BACKEND_GUIDE.md) for adding a real backend with:
- FastAPI (Python)
- Express.js (Node)
- WebSocket server
- PDF processing API

---

## 📝 Example Use Cases

1. **Hackathon Demos** - Showcase UI/UX skills
2. **Portfolio Projects** - Demonstrate React + TypeScript
3. **Educational Tools** - Teach about streaming data
4. **Design Inspiration** - Cyber-themed interfaces
5. **Prototype Testing** - Test dashboard concepts

---

## 🛠️ Customization

### Adding New Log Events

Edit `/hooks/useWebSocket.ts`:

```typescript
const simulatedEvents = [
  { tag: 'CUSTOM', message: 'Your custom event', type: 'info' },
  // ...
];
```

### Changing Color Scheme

Update Tailwind classes:
- Replace `#00ff88` with your primary color
- Replace `#00eaff` with your secondary color

### Modifying Upload Behavior

Edit `/services/api.ts`:

```typescript
export async function uploadPdf(file: File) {
  // Customize mock response here
}
```

---

## 🤝 Contributing

This is a demo project. Feel free to:
- Fork and customize
- Use as a template
- Integrate with your own backend
- Adapt for your use case

---

## 📄 License

MIT License - Free to use for educational and commercial purposes.

---

## 🙏 Acknowledgments

- Inspired by sci-fi command center interfaces
- Built with modern web technologies
- Designed for safe, educational demonstration

---

## 📧 Questions?

This is a **demonstration application** built for:
- Learning React and TypeScript
- Showcasing UI/UX design
- Educational purposes only

**Remember**: All data is simulated and fictional. No real security operations are performed.

---

## 🎬 Screenshots

### Main Dashboard
![Dashboard with active terminal feed and status indicators]

### Document Processing
![PDF upload and text extraction interface]

### Mobile View
![Responsive mobile layout]

---

**Built with ❤️ for education and demonstration purposes**

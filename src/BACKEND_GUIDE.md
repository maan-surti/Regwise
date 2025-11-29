# Backend Implementation Guide

This document provides instructions for implementing a real backend for the Cyber Operations Dashboard.

## Current State

The application currently uses **simulated/mocked services** with no real backend. All functionality is client-side only.

## Backend Architecture Options

### Option 1: FastAPI (Python) Backend

```python
# main.py
from fastapi import FastAPI, WebSocket, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import asyncio
from datetime import datetime
import PyPDF2
import io

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# WebSocket endpoint for streaming logs
@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    
    try:
        # Send simulated events
        events = [
            {"tag": "SYSTEM", "message": "STREAM_CONNECTED", "type": "success"},
            {"tag": "EVENT", "message": "SIM_EVENT_001 RECEIVED", "type": "info"},
            # ... add more events
        ]
        
        for event in events:
            timestamp = datetime.now().strftime("%H:%M:%S")
            await websocket.send_json({
                "timestamp": timestamp,
                **event
            })
            await asyncio.sleep(2)  # Send every 2 seconds
            
    except Exception as e:
        print(f"WebSocket error: {e}")
    finally:
        await websocket.close()

# PDF Upload endpoint
@app.post("/api/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):
    try:
        # Read PDF content
        pdf_content = await file.read()
        pdf_reader = PyPDF2.PdfReader(io.BytesIO(pdf_content))
        
        # Extract text from all pages
        extracted_text = ""
        for page in pdf_reader.pages:
            extracted_text += page.extract_text()
        
        return {
            "success": True,
            "filename": file.filename,
            "size": len(pdf_content),
            "extractedText": extracted_text[:2000],  # First 2000 chars
            "metadata": {
                "pages": len(pdf_reader.pages),
                "uploadTime": datetime.now().isoformat()
            }
        }
    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

**Install dependencies:**
```bash
pip install fastapi uvicorn python-multipart PyPDF2 websockets
```

**Run the server:**
```bash
python main.py
```

---

### Option 2: Node.js/Express Backend

```javascript
// server.js
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const WebSocket = require('ws');
const http = require('http');
const pdfParse = require('pdf-parse');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server, path: '/ws' });

app.use(cors());
app.use(express.json());

// Configure multer for file uploads
const upload = multer({ storage: multer.memoryStorage() });

// WebSocket connection handler
wss.on('connection', (ws) => {
  console.log('WebSocket client connected');
  
  const events = [
    { tag: 'SYSTEM', message: 'STREAM_CONNECTED', type: 'success' },
    { tag: 'EVENT', message: 'SIM_EVENT_001 RECEIVED', type: 'info' },
    // ... add more events
  ];
  
  let index = 0;
  const interval = setInterval(() => {
    if (ws.readyState === WebSocket.OPEN) {
      const timestamp = new Date().toTimeString().split(' ')[0];
      ws.send(JSON.stringify({
        timestamp,
        ...events[index % events.length]
      }));
      index++;
    }
  }, 2000);
  
  ws.on('close', () => {
    clearInterval(interval);
    console.log('WebSocket client disconnected');
  });
});

// PDF upload endpoint
app.post('/api/upload-pdf', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No file uploaded' });
    }
    
    const pdfData = await pdfParse(req.file.buffer);
    
    res.json({
      success: true,
      filename: req.file.originalname,
      size: req.file.size,
      extractedText: pdfData.text.substring(0, 2000),
      metadata: {
        pages: pdfData.numpages,
        uploadTime: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = 8000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

**Install dependencies:**
```bash
npm install express cors multer ws pdf-parse
```

**Run the server:**
```bash
node server.js
```

---

## Frontend Integration

### 1. Update WebSocket Hook (`/hooks/useWebSocket.ts`)

Replace the simulated interval with real WebSocket connection:

```typescript
export function useWebSocket() {
  const [messages, setMessages] = useState<LogMessage[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);

  const startStream = () => {
    setIsActive(true);
    
    // Connect to real WebSocket
    const ws = new WebSocket('ws://localhost:8000/ws');
    wsRef.current = ws;
    
    ws.onopen = () => {
      setIsConnected(true);
      console.log('WebSocket connected');
    };
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      const newMessage: LogMessage = {
        id: `log-${Date.now()}-${Math.random()}`,
        timestamp: data.timestamp,
        tag: data.tag,
        message: data.message,
        type: data.type,
      };
      
      setMessages((prev) => {
        const updated = [...prev, newMessage];
        return updated.slice(-150);
      });
    };
    
    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
    
    ws.onclose = () => {
      setIsConnected(false);
      console.log('WebSocket disconnected');
    };
  };

  const stopStream = () => {
    setIsActive(false);
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
  };

  // ... rest of the hook
}
```

### 2. Update API Service (`/services/api.ts`)

Replace mock with real API call:

```typescript
export async function uploadPdf(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch('http://localhost:8000/api/upload-pdf', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Upload failed');
  }

  return response.json();
}
```

---

## Environment Variables

Create a `.env` file:

```env
VITE_API_URL=http://localhost:8000
VITE_WS_URL=ws://localhost:8000/ws
```

Update code to use environment variables:

```typescript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws';
```

---

## Security Considerations

⚠️ **Important Security Notes:**

1. **CORS Configuration**: Restrict origins in production
2. **File Upload Limits**: Add file size limits (e.g., max 10MB)
3. **File Validation**: Validate PDF file type and content
4. **Rate Limiting**: Implement rate limiting for API endpoints
5. **Authentication**: Add JWT or session-based auth for production
6. **Input Sanitization**: Sanitize all user inputs
7. **HTTPS**: Use HTTPS in production
8. **Environment Separation**: Never commit API keys or secrets

---

## Testing Backend

### Test WebSocket:
```bash
# Using websocat
websocat ws://localhost:8000/ws

# Using curl for REST API
curl -X POST -F "file=@test.pdf" http://localhost:8000/api/upload-pdf
```

---

## Deployment Options

### 1. **Railway/Render** (Recommended for demos)
- Easy deployment
- Free tier available
- Automatic HTTPS

### 2. **AWS Lambda + API Gateway**
- Serverless option
- Pay per use
- Requires more setup

### 3. **Docker Containerization**
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## Current Mock Implementation

The app is **fully functional** without a backend using:
- Simulated WebSocket messages via `setInterval`
- Mock PDF text extraction
- Client-side state management

This allows for:
✅ Complete UI/UX demonstration
✅ Zero backend dependencies
✅ Easy hackathon demos
✅ Rapid prototyping

To add real backend, simply replace the mock implementations in:
- `/hooks/useWebSocket.ts`
- `/services/api.ts`

---

## Questions?

This is a **safe, educational demo** with:
- No real security operations
- Fictional data only
- No harmful content
- Purely demonstrational purposes

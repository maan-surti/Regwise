// Mock API services for PDF upload and processing
// In production, these would connect to real backend endpoints

interface UploadResponse {
  success: boolean;
  filename: string;
  size: number;
  extractedText: string;
  metadata: {
    pages: number;
    uploadTime: string;
  };
}

export async function uploadPdf(file: File): Promise<UploadResponse> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // In production, this would be:
  // const formData = new FormData();
  // formData.append('file', file);
  // const response = await fetch('/api/upload-pdf', {
  //   method: 'POST',
  //   body: formData,
  // });
  // return response.json();

  // Mock response with simulated PDF text extraction
  const mockExtractedText = `Document Analysis Report
Generated: ${new Date().toLocaleString()}
File: ${file.name}

EXECUTIVE SUMMARY
================

This document contains simulated content extracted from the uploaded PDF file. In a production environment, this text would be parsed using advanced OCR and PDF processing libraries such as pdf.js, PyPDF2, or Apache PDFBox.

EXTRACTION DETAILS
==================

The system has successfully processed ${Math.floor(file.size / 1024)} KB of data across an estimated ${Math.ceil(Math.random() * 20)} pages. Each page has been analyzed for text content, embedded images, and structural elements.

Key Features Detected:
• Paragraph structure and formatting preserved
• Tables and structured data identified
• Metadata extraction completed
• Character encoding: UTF-8
• Language detection: English

CONTENT PREVIEW
===============

The extracted text maintains the original document's semantic structure, allowing for accurate content analysis and information retrieval. Natural language processing algorithms have been applied to identify key entities, topics, and sentiment.

Machine learning models classify this document type and extract relevant metadata for indexing and search optimization. All processing occurs in a secure, isolated environment with no external data transmission.

SECURITY NOTICE
===============

This is a demonstration system operating with simulated data only. No actual document content is stored or transmitted to external systems. All operations are performed client-side for educational and demonstration purposes.

For production use, implement proper authentication, encryption, and data handling procedures in compliance with applicable privacy regulations.

END OF REPORT
=============

Additional content and detailed analysis would continue here in a real document extraction system.`;

  return {
    success: true,
    filename: file.name,
    size: file.size,
    extractedText: mockExtractedText,
    metadata: {
      pages: Math.ceil(Math.random() * 20),
      uploadTime: new Date().toISOString(),
    },
  };
}

// Mock WebSocket connection (in production, this would connect to ws://localhost:8000/ws)
export function connectWebSocket(onMessage: (message: any) => void) {
  // This would be:
  // const ws = new WebSocket('ws://localhost:8000/ws');
  // ws.onmessage = (event) => {
  //   const data = JSON.parse(event.data);
  //   onMessage(data);
  // };
  // return ws;

  // For now, we're using the useWebSocket hook with simulated messages
  console.log('WebSocket mock initialized');
}

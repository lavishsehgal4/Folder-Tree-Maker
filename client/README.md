# File Upload React App

A simple React application built with Vite for file uploading functionality.

## Features

- File selection with drag-and-drop interface
- Upload progress indication
- Success/error status messages
- File information display (name, size)
- Reset functionality
- Ready for backend API integration

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Backend Integration

The app is ready for backend integration. To connect to your API:

1. Open `src/components/FileUpload.jsx`
2. Uncomment the API call code in the `handleUpload` function
3. Replace `/api/upload` with your actual backend endpoint
4. Add any required headers or authentication

Example backend integration:
```javascript
const formData = new FormData()
formData.append('file', selectedFile)

const response = await fetch('/api/upload', {
  method: 'POST',
  body: formData,
  headers: {
    // Add any required headers here
  }
})
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── FileUpload.jsx
│   │   └── FileUpload.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```
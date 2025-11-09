import { useState } from 'react'
import FileUpload from './components/FileUpload'
import './App.css'

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>File Upload Application</h1>
        <p>Upload your files easily and securely</p>
      </header>
      
      <main className="App-main">
        <FileUpload />
      </main>
    </div>
  )
}

export default App
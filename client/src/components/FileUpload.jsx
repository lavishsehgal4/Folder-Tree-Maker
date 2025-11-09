import { useState } from 'react'
import './FileUpload.css'

const FileUpload = () => {
  const [selectedFile, setSelectedFile] = useState(null)
  const [uploadStatus, setUploadStatus] = useState('')
  const [isUploading, setIsUploading] = useState(false)

  const handleFileSelect = (event) => {
    const file = event.target.files[0]
    setSelectedFile(file)
    setUploadStatus('')
  }

  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadStatus('Please select a file first')
      return
    }

    setIsUploading(true)
    setUploadStatus('Uploading...')

    try {
      // TODO: Replace with actual backend API call
      // const formData = new FormData()
      // formData.append('file', selectedFile)
      // 
      // const response = await fetch('/api/upload', {
      //   method: 'POST',
      //   body: formData
      // })
      // 
      // if (response.ok) {
      //   setUploadStatus('Upload successful!')
      // } else {
      //   setUploadStatus('Upload failed. Please try again.')
      // }

      // Simulate API call for now
      await new Promise(resolve => setTimeout(resolve, 2000))
      setUploadStatus('Upload successful!')
      
    } catch (error) {
      console.error('Upload error:', error)
      setUploadStatus('Upload failed. Please try again.')
    } finally {
      setIsUploading(false)
    }
  }

  const resetUpload = () => {
    setSelectedFile(null)
    setUploadStatus('')
    document.getElementById('file-input').value = ''
  }

  return (
    <div className="file-upload-container">
      <div className="upload-card">
        <div className="upload-icon">
          📁
        </div>
        
        <h2>Upload Your File</h2>
        
        <div className="file-input-section">
          <input
            id="file-input"
            type="file"
            onChange={handleFileSelect}
            className="file-input"
            accept="*/*"
          />
          <label htmlFor="file-input" className="file-input-label">
            Choose File
          </label>
        </div>

        {selectedFile && (
          <div className="selected-file">
            <p><strong>Selected:</strong> {selectedFile.name}</p>
            <p><strong>Size:</strong> {(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        )}

        <div className="upload-actions">
          <button
            onClick={handleUpload}
            disabled={!selectedFile || isUploading}
            className="upload-button"
          >
            {isUploading ? 'Uploading...' : 'Upload File'}
          </button>
          
          {selectedFile && (
            <button
              onClick={resetUpload}
              className="reset-button"
              disabled={isUploading}
            >
              Reset
            </button>
          )}
        </div>

        {uploadStatus && (
          <div className={`upload-status ${uploadStatus.includes('successful') ? 'success' : uploadStatus.includes('failed') ? 'error' : 'info'}`}>
            {uploadStatus}
          </div>
        )}

        <div className="api-placeholder">
          <h3>Backend API Integration</h3>
          <p>Ready for backend connection at <code>/api/upload</code></p>
          <p>Uncomment the API call in the handleUpload function</p>
        </div>
      </div>
    </div>
  )
}

export default FileUpload
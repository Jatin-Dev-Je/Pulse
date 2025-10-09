import * as React from "react";

interface UploadCardProps {
  onUpload?: (file: File) => void;
}

export function UploadCard({ onUpload }: UploadCardProps) {
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [dragActive, setDragActive] = React.useState(false);
  const [uploadingFile, setUploadingFile] = React.useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = React.useState(0);
  const [uploadStage, setUploadStage] = React.useState<'uploading' | 'extracting' | 'embedding'>('uploading');
  const [uploadingComplete, setUploadingComplete] = React.useState(false);

  // Handle file selection from input
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      startFileUpload(files[0]);
    }
  };

  // Handle file drop
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      startFileUpload(e.dataTransfer.files[0]);
    }
  };

  // Handle drag events
  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  // Start file upload process
  const startFileUpload = (file: File) => {
    if (file.type !== "application/pdf") {
      alert("Please upload a PDF file");
      return;
    }
    
    setUploadingFile(file);
    setUploadProgress(0);
    setUploadStage('uploading');
    setUploadingComplete(false);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          
          // Move to extracting stage
          setTimeout(() => {
            setUploadStage('extracting');
            simulateExtracting();
          }, 500);
          
          return 100;
        }
        return prev + 5;
      });
    }, 200);
  };
  
  // Simulate extracting stage
  const simulateExtracting = () => {
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          
          // Move to embedding stage
          setTimeout(() => {
            setUploadStage('embedding');
            simulateEmbedding();
          }, 500);
          
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };
  
  // Simulate embedding stage
  const simulateEmbedding = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 2;
      setUploadProgress(progress);
      
      if (progress >= 100) {
        clearInterval(interval);
        
        // Complete upload process
        setTimeout(() => {
          if (onUpload && uploadingFile) {
            // Create a PDF document object
            const newPdf = {
              id: Date.now().toString(),
              name: uploadingFile.name.replace('.pdf', ''),
              url: URL.createObjectURL(uploadingFile),
              pageCount: 0, // This would be determined by the PDF reader
              dateAdded: new Date().toISOString(),
            };
            
            onUpload(uploadingFile);
            
            // Navigate to reader after upload is complete
            // In a real app, you would save the PDF to the backend first
            // then redirect with the ID from the backend
          }
          setUploadingComplete(true);
          // Give time to show the completion state before closing
          setTimeout(() => setModalOpen(false), 1500);
        }, 500);
      }
    }, 100);
  };

  const openModal = () => {
    setModalOpen(true);
    setUploadingFile(null);
    setUploadProgress(0);
    setUploadStage('uploading');
  };

  const closeModal = () => {
    if (!uploadingFile || uploadingComplete) {
      setModalOpen(false);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      <div
        onClick={openModal}
        className="group cursor-pointer border-2 border-dashed border-gray-600 rounded-xl flex flex-col items-center justify-center hover:border-blue-400 hover:bg-blue-400/5 hover:scale-[1.02] transition-all duration-300"
        style={{ aspectRatio: '3/4' }}
      >
        <div className="text-center">
          {/* Plus Icon */}
          <svg className="w-12 h-12 mb-2 text-gray-400 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>

          <p className="text-gray-400 group-hover:text-blue-400 text-sm transition-colors duration-300">Upload new PDF</p>
        </div>
      </div>

      {/* Upload Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 animate-fade-in">
          <div className="bg-[#1E1F37] rounded-xl w-full max-w-md p-6 shadow-xl animate-fade-in-up">
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-medium text-white">Upload new PDF</h3>
              <button 
                onClick={closeModal}
                className="text-gray-400 hover:text-white"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {!uploadingFile ? (
              /* Drop Zone */
              <div 
                className={`border-2 border-dashed rounded-lg p-8 mb-4 transition-all duration-200 ${
                  dragActive ? 'border-indigo-500 bg-indigo-900/20 scale-[1.02]' : 'border-gray-600 hover:border-indigo-400'
                }`}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
              >
                <div className="flex flex-col items-center text-center">
                  {/* PDF Icon */}
                  <div className="text-indigo-400 mb-2">
                    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <p className="mb-1 text-white">Drag & drop your PDF here</p>
                  <p className="text-gray-400 text-sm mb-4">or</p>
                  <button
                    onClick={openFileDialog}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/20"
                  >
                    Browse files
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>
              </div>
            ) : (
              /* Upload Progress */
              <div>
                {/* File Info */}
                <div className="flex items-center bg-[#252644] p-3 rounded-lg mb-6">
                  <div className="flex items-center flex-1">
                    <div className="text-indigo-400 mr-3">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="flex-1 truncate">
                      {uploadingFile.name}
                    </div>
                  </div>
                  <div className="ml-2 text-sm text-gray-400">
                    {uploadProgress.toFixed()}%
                  </div>
                  {!uploadingComplete && (
                    <button 
                      onClick={() => {}} 
                      className="ml-2 text-gray-400 hover:text-white"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>

                {/* Progress Bar */}
                <div className="bg-gray-700/50 h-1 rounded-full mb-10 overflow-hidden">
                  <div 
                    className="bg-indigo-500 h-full rounded-full transition-all ease-out duration-500" 
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
                
                {/* Processing Status */}
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-3">
                    <svg className="w-16 h-16 text-indigo-600/20" fill="currentColor" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="40" strokeWidth="8" fill="none" stroke="currentColor" />
                    </svg>
                    {!uploadingComplete ? (
                      <svg 
                        className="w-16 h-16 absolute top-0 left-0 text-indigo-500 animate-spin-slow" 
                        viewBox="0 0 100 100"
                      >
                        <circle 
                          cx="50" 
                          cy="50" 
                          r="40" 
                          stroke="currentColor" 
                          strokeWidth="8" 
                          fill="none"
                          strokeDasharray="60 250" 
                        />
                      </svg>
                    ) : (
                      <svg 
                        className="w-16 h-16 absolute top-0 left-0 text-emerald-500 transition-opacity duration-300" 
                        viewBox="0 0 100 100"
                      >
                        <circle 
                          cx="50" 
                          cy="50" 
                          r="40" 
                          stroke="currentColor" 
                          strokeWidth="8" 
                          fill="none"
                        />
                      </svg>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center">
                      {!uploadingComplete ? (
                        <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      ) : (
                        <svg className="w-8 h-8 text-emerald-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <h4 className="text-white font-medium mb-2">
                    {!uploadingComplete ? 'Processing your PDF...' : 'PDF processed successfully!'}
                  </h4>
                  <div className="flex items-center justify-center text-sm">
                    <div className={uploadStage === 'uploading' ? 'text-indigo-400' : 'text-gray-500'}>
                      Uploading: {uploadStage === 'uploading' ? `${uploadProgress}%` : '100%'}
                    </div>
                    <div className="mx-2 text-gray-500">|</div>
                    <div className={uploadStage === 'extracting' ? 'text-indigo-400' : 'text-gray-500'}>
                      Extracting: {uploadStage === 'extracting' ? `${uploadProgress}%` : (uploadStage === 'uploading' ? '0%' : '100%')}
                    </div>
                    <div className="mx-2 text-gray-500">|</div>
                    <div className={uploadStage === 'embedding' ? 'text-indigo-400' : 'text-gray-500'}>
                      Embedding: {uploadStage === 'embedding' ? `${uploadProgress}%` : (uploadStage === 'uploading' || uploadStage === 'extracting' ? '0%' : '100%')}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
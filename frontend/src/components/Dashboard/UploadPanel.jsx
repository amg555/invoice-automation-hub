import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileType, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { invoiceService } from '../../services/api';
import toast from 'react-hot-toast';

export default function UploadPanel({ onUploadSuccess }) {
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback(async (acceptedFiles) => {
    if (acceptedFiles.length === 0) return;

    const file = acceptedFiles[0];
    setUploading(true);

    try {
      await invoiceService.uploadInvoice(file);
      toast.success('Extraction engine started! Check results soon.');
      if (onUploadSuccess) onUploadSuccess();
    } catch (error) {
      toast.error('Upload failed. Please try again.');
      console.error('Upload error:', error);
    } finally {
      setUploading(false);
    }
  }, [onUploadSuccess]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/*': ['.png', '.jpg', '.jpeg', '.tiff', '.bmp']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  return (
    <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm shadow-gray-200/50 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black text-gray-900 tracking-tight">Upload Center</h2>
        <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
      </div>
      
      <div
        {...getRootProps()}
        className={`relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300 group
          ${isDragActive ? 'border-indigo-500 bg-indigo-50/50 scale-[1.02]' : 'border-gray-200 hover:border-indigo-400 hover:bg-gray-50/50'}
          ${uploading ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
      >
        <input {...getInputProps()} disabled={uploading} />
        
        <div className={`mx-auto h-16 w-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 
          ${isDragActive ? 'bg-indigo-600 text-white rotate-12' : 'bg-gray-100 text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600'}`}>
          {uploading ? (
            <Loader2 className="h-8 w-8 animate-spin" />
          ) : (
            <UploadCloud className="h-8 w-8" />
          )}
        </div>
        
        {isDragActive ? (
          <p className="text-indigo-600 font-bold text-lg">Drop to Extract</p>
        ) : uploading ? (
          <div className="space-y-2">
            <p className="text-indigo-600 font-bold">Neural Engine Working...</p>
            <div className="w-24 h-1 bg-gray-100 rounded-full mx-auto overflow-hidden">
               <div className="h-full bg-indigo-600 animate-progress-indefinite"></div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <p className="text-gray-900 font-bold text-lg leading-none mb-1">Click or drag invoice</p>
              <p className="text-sm text-gray-400 font-medium">Auto-detection enabled</p>
            </div>
            
            <div className="flex items-center justify-center space-x-2 pt-2">
               <div className="flex items-center px-2 py-1 rounded bg-gray-100 text-[10px] font-bold text-gray-500 uppercase tracking-tighter">
                  <FileType className="w-3 h-3 mr-1" /> PDF
               </div>
               <div className="flex items-center px-2 py-1 rounded bg-gray-100 text-[10px] font-bold text-gray-500 uppercase tracking-tighter">
                  <FileType className="w-3 h-3 mr-1" /> Images
               </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 pt-8 border-t border-gray-50">
         <div className="flex items-start space-x-3 text-xs text-gray-400 font-medium leading-relaxed">
            <div className="mt-1">
               <CheckCircle className="h-3 w-3 text-emerald-500" />
            </div>
            <p>OCR technology extracts text with high fidelity across all languages.</p>
         </div>
      </div>
    </div>
  );
}
import React, { useState, useRef } from 'react';
import { Upload, X, FileText, Image as ImageIcon, CheckCircle, AlertCircle, Eye, Trash2 } from 'lucide-react';
import { uploadToCloudinary, validateFile } from '../../services/cloudinaryService';
import { Modal, Button } from '../common/UIComponents';

export const FileUploadModal = ({
  isOpen,
  onClose,
  onUploadComplete,
  title = 'Upload Clinical Document',
  accept = 'image/*,application/pdf',
  maxSizeMB = 5,
}) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);
  const [docType, setDocType] = useState('Medical Report');
  const fileInputRef = useRef(null);

  const handleFileChange = (selectedFile) => {
    setError(null);
    if (!selectedFile) return;

    const validation = validateFile(selectedFile);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setFile(selectedFile);

    if (selectedFile.type.startsWith('image/')) {
      const url = URL.createObjectURL(selectedFile);
      setPreview(url);
    } else {
      setPreview(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setProgress(0);
    setError(null);

    try {
      const uploadedDoc = await uploadToCloudinary(file, (percent) => {
        setProgress(percent);
      });

      const finalDocument = {
        ...uploadedDoc,
        category: docType,
      };

      if (onUploadComplete) {
        onUploadComplete(finalDocument);
      }
      onClose();
      // Reset state
      setFile(null);
      setPreview(null);
      setProgress(0);
    } catch (err) {
      setError(err.message || 'File upload failed');
    } finally {
      setUploading(false);
    }
  };

  const removeSelectedFile = () => {
    setFile(null);
    setPreview(null);
    setProgress(0);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-lg">
      <div className="space-y-4">
        {/* Document Category */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
            Document Category
          </label>
          <select
            value={docType}
            onChange={(e) => setDocType(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm py-2.5 px-3.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          >
            <option value="Medical Report">Medical Report</option>
            <option value="Lab Report">Lab Report</option>
            <option value="Prescription">Prescription</option>
            <option value="Insurance Document">Insurance Document</option>
            <option value="Patient Profile Photo">Patient Profile Photo</option>
          </select>
        </div>

        {/* Dropzone */}
        {!file ? (
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500 rounded-2xl p-8 text-center cursor-pointer transition-colors bg-slate-50/50 dark:bg-slate-850/50 flex flex-col items-center justify-center gap-3 group"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => handleFileChange(e.target.files[0])}
              accept={accept}
              className="hidden"
            />
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Click to upload or drag & drop
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Supported: JPG, PNG, WEBP, PDF (Max {maxSizeMB} MB)
              </p>
            </div>
          </div>
        ) : (
          /* Selected File Preview Box */
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 overflow-hidden">
                {preview ? (
                  <img src={preview} alt="Preview" className="w-12 h-12 object-cover rounded-lg border border-slate-200 shrink-0" />
                ) : (
                  <div className="w-12 h-12 rounded-lg bg-red-100 dark:bg-red-950/60 text-red-600 flex items-center justify-center shrink-0">
                    <FileText className="w-6 h-6" />
                  </div>
                )}
                <div className="overflow-hidden text-left">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">{file.name}</p>
                  <p className="text-[11px] text-slate-400">{(file.size / (1024 * 1024)).toFixed(2)} MB · {file.type}</p>
                </div>
              </div>
              {!uploading && (
                <button
                  type="button"
                  onClick={removeSelectedFile}
                  className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Progress Bar */}
            {uploading && (
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Uploading to Cloudinary...</span>
                  <span className="font-semibold text-emerald-600">{progress}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-500 h-2 rounded-full transition-all duration-200"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 flex items-center gap-2 text-rose-600 dark:text-rose-400 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <Button variant="secondary" onClick={onClose} disabled={uploading}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleUpload}
            disabled={!file || uploading}
            loading={uploading}
            icon={Upload}
          >
            Start Upload
          </Button>
        </div>
      </div>
    </Modal>
  );
};

/**
 * High-res Image & PDF Document Viewer Modal
 */
export const DocumentPreviewModal = ({ isOpen, onClose, document }) => {
  if (!isOpen || !document) return null;

  const isPDF = document.type === 'application/pdf' || document.name?.toLowerCase().endsWith('.pdf');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={document.name || 'Document Viewer'} maxWidth="max-w-4xl">
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pb-2 border-b border-slate-100 dark:border-slate-800">
          <span>Uploaded on: <strong>{document.uploadDate || document.uploadedAt || 'Recent'}</strong></span>
          <span>Size: <strong>{document.size || 'N/A'}</strong></span>
        </div>

        <div className="min-h-[360px] max-h-[550px] overflow-auto rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center p-2">
          {isPDF ? (
            <div className="w-full h-[500px] flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-red-100 dark:bg-red-950/60 text-red-600 flex items-center justify-center">
                <FileText className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">{document.name}</h4>
                <p className="text-xs text-slate-400 mt-1">Portable Document Format (PDF)</p>
              </div>
              <iframe
                src={document.url}
                title={document.name}
                className="w-full h-80 rounded-lg border border-slate-200 dark:border-slate-800 bg-white"
              />
              <a
                href={document.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500 text-white hover:bg-emerald-600 transition-colors shadow-sm"
              >
                <Eye className="w-4 h-4" /> Open Full PDF in New Tab
              </a>
            </div>
          ) : (
            <img
              src={document.url}
              alt={document.name}
              className="max-h-[500px] w-auto object-contain rounded-lg mx-auto shadow-md"
            />
          )}
        </div>

        <div className="flex justify-end gap-2">
          <a
            href={document.url}
            download={document.name}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors"
          >
            Download File
          </a>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
};

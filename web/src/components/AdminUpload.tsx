'use client';

import { useState } from 'react';

export default function AdminUpload() {
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [status, setStatus] = useState<string>('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setUploading(true);
        setStatus('Uploading and processing...');

        // Simulate upload delay
        setTimeout(() => {
            setUploading(false);
            setStatus('Upload complete! Metadata generated: Exam Paper (2023).');
        }, 2000);

        // TODO: Implement actual upload logic to Python backend
        /*
        const formData = new FormData();
        formData.append('file', file);
    
        try {
          const res = await fetch('/api/upload', {
            method: 'POST',
            body: formData,
          });
          // ...
        } catch (error) {
          console.error(error);
          setStatus('Upload failed.');
        }
        */
    };

    return (
        <div className="glass-panel p-8 rounded-2xl max-w-md w-full mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-gradient">Upload Documents</h2>

            <div className="mb-6">
                <label className="block text-sm font-medium mb-2 text-slate-300">
                    Select PDF
                </label>
                <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="block w-full text-sm text-slate-300
            file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-600 file:text-white
            hover:file:bg-blue-700
            cursor-pointer"
                />
            </div>

            {file && (
                <div className="mb-4 text-sm text-slate-400">
                    Selected: <span className="text-white">{file.name}</span>
                </div>
            )}

            <button
                onClick={handleUpload}
                disabled={!file || uploading}
                className={`w-full py-3 px-4 rounded-xl font-bold transition-all duration-200
          ${!file || uploading
                        ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:shadow-lg hover:scale-[1.02]'
                    }`}
            >
                {uploading ? 'Processing...' : 'Upload & Ingest'}
            </button>

            {status && (
                <div className="mt-4 p-3 rounded-lg bg-white/5 border border-white/10 text-center text-sm">
                    {status}
                </div>
            )}
        </div>
    );
}

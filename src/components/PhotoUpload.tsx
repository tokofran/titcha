import React, { useState, useRef } from 'react';
import { Camera, Upload, X, User } from 'lucide-react';

interface PhotoUploadProps {
  currentPhoto?: string;
  onPhotoChange: (photo: string | null) => void;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export default function PhotoUpload({ 
  currentPhoto, 
  onPhotoChange, 
  size = 'medium',
  className = '' 
}: PhotoUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-32 h-32',
    large: 'w-48 h-48'
  };

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Veuillez sélectionner un fichier image');
      return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      alert('La taille du fichier ne doit pas dépasser 5MB');
      return;
    }

    setIsUploading(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      onPhotoChange(result);
      setIsUploading(false);
    };
    reader.onerror = () => {
      alert('Erreur lors du chargement de l\'image');
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemovePhoto = () => {
    onPhotoChange(null);
  };

  return (
    <div className={`relative ${className}`}>
      <div
        className={`${sizeClasses[size]} relative rounded-full overflow-hidden border-2 border-dashed transition-all cursor-pointer ${
          dragOver 
            ? 'border-emerald-500 bg-emerald-50' 
            : currentPhoto 
            ? 'border-emerald-300' 
            : 'border-gray-300 hover:border-emerald-400'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={handleClick}
      >
        {isUploading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
          </div>
        ) : currentPhoto ? (
          <>
            <img
              src={currentPhoto}
              alt="Photo de profil"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all flex items-center justify-center">
              <Camera className="h-6 w-6 text-white opacity-0 hover:opacity-100 transition-opacity" />
            </div>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 hover:text-emerald-600 transition-colors">
            <Upload className="h-8 w-8 mb-2" />
            <span className="text-xs text-center px-2">
              {size === 'large' ? 'Cliquez ou glissez une photo' : 'Photo'}
            </span>
          </div>
        )}
      </div>

      {currentPhoto && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleRemovePhoto();
          }}
          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
        >
          <X className="h-3 w-3" />
        </button>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileInputChange}
        className="hidden"
      />
    </div>
  );
}
import { createContext, useContext, useRef, useState } from "react";
import type { ChangeEvent, Dispatch, DragEvent, SetStateAction } from "react";

export interface EncryptedFileItem {
  name: string;
  size: number;
  blob: Blob;
}

export interface FileCipherContextValue {
  files: File[];
  addFiles: (newFiles: FileList | File[]) => void;
  removeFile: (index: number) => void;
  clearFiles: () => void;
  encryptedFiles: EncryptedFileItem[];
  setEncryptedFiles: Dispatch<SetStateAction<EncryptedFileItem[]>>;
  removeEncryptedFile: (index: number) => void;
  clearEncryptedFiles: () => void;
  recoverFiles: File[];
  addRecoverFiles: (newFiles: FileList | File[]) => void;
  removeRecoverFile: (index: number) => void;
  clearRecoverFiles: () => void;
}

export const FileCipherContext = createContext<FileCipherContextValue | undefined>(undefined);

export const useFileCipher = () => {
  const context = useContext(FileCipherContext);
  if (!context) {
    throw new Error("useFileCipher debe usarse dentro de un FileCipherProvider");
  }
  return context;
};

export const useFileInput = (addFiles: (newFiles: FileList | File[]) => void) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files ? Array.from(e.target.files) : [];
    if (selected.length > 0) {
      addFiles(selected);
      e.target.value = '';
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return {
    isDragging,
    fileInputRef,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileChange,
    handleClick,
  };
};

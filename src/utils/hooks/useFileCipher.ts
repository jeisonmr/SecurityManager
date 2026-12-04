import { createContext, useContext } from "react";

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
  setEncryptedFiles: (items: EncryptedFileItem[]) => void;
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

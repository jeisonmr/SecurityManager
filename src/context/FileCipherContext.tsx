import { useState, type ReactNode } from "react";
import { FileCipherContext, type EncryptedFileItem } from "../utils/hooks/useFileCipher";

const isSameFile = (a: File, b: File) =>
  a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;

const appendUniqueFiles = (prev: File[], newFiles: FileList | File[]) => {
  const incoming = Array.from(newFiles);
  if (incoming.length === 0) return prev;

  const uniqueIncoming = incoming.filter(
    (candidate) => !prev.some((existing) => isSameFile(existing, candidate))
  );
  return [...prev, ...uniqueIncoming];
};

export const FileCipherProvider = ({ children }: { children: ReactNode }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [encryptedFiles, setEncryptedFiles] = useState<EncryptedFileItem[]>([]);
  const [recoverFiles, setRecoverFiles] = useState<File[]>([]);

  const addFiles = (newFiles: FileList | File[]) => {
    setFiles((prev) => appendUniqueFiles(prev, newFiles));
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const clearFiles = () => {
    setFiles([]);
  };

  const removeEncryptedFile = (index: number) => {
    setEncryptedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const clearEncryptedFiles = () => {
    setEncryptedFiles([]);
  };

  const addRecoverFiles = (newFiles: FileList | File[]) => {
    setRecoverFiles((prev) => appendUniqueFiles(prev, newFiles));
  };

  const removeRecoverFile = (index: number) => {
    setRecoverFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const clearRecoverFiles = () => {
    setRecoverFiles([]);
  };

  return (
    <FileCipherContext.Provider
      value={{
        files,
        addFiles,
        removeFile,
        clearFiles,
        encryptedFiles,
        setEncryptedFiles,
        removeEncryptedFile,
        clearEncryptedFiles,
        recoverFiles,
        addRecoverFiles,
        removeRecoverFile,
        clearRecoverFiles,
      }}
    >
      {children}
    </FileCipherContext.Provider>
  );
};

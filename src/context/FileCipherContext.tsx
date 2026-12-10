import { useState, type ReactNode } from "react";
import { FileCipherContext, type EncryptedFileItem } from "../utils/hooks/useFileAdd";

const isSameFile = (a: File, b: File) =>
  a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;

const appendUniqueFiles = (prev: File[], incoming: File[]) => {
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
    const incoming = Array.from(newFiles);
    setFiles((prev) => appendUniqueFiles(prev, incoming));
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
    const incoming = Array.from(newFiles);
    setRecoverFiles((prev) => appendUniqueFiles(prev, incoming));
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

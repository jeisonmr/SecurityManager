import { useState } from "react"
import { useFileCipher, useFileInput } from "./useFileAdd"
import { encryptFileWithPassword } from "../../scripts/FileCrypto"
import type { EncryptedFileItem } from "./useFileAdd"

export const useFileEncrypt = () => {
  const { files, addFiles, removeFile, clearFiles, setEncryptedFiles } = useFileCipher()
  const input = useFileInput(addFiles)

  const [isEncrypting, setIsEncrypting] = useState(false)
  const [encryptError, setEncryptError] = useState("")

  const encryptFiles = async (password: string): Promise<boolean> => {
    if (files.length === 0 || !password) return false

    setIsEncrypting(true)
    setEncryptError("")

    try {
      const items: EncryptedFileItem[] = []
      for (const file of files) {
        const blob = await encryptFileWithPassword(file, password)
        items.push({ name: `${file.name}.enc`, size: blob.size, blob })
      }
      setEncryptedFiles((prev) => [...prev, ...items])
      clearFiles()
      return true
    } catch {
      setEncryptError("No se pudieron cifrar los archivos.")
      return false
    } finally {
      setIsEncrypting(false)
    }
  }

  return {
    files,
    addFiles,
    removeFile,
    isEncrypting,
    encryptError,
    encryptFiles,
    ...input,
  }
}

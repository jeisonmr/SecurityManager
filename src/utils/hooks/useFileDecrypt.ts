import { useState } from "react"
import { useFileCipher, useFileInput } from "./useFileAdd"
import { decryptFileWithPassword } from "../../scripts/FileCrypto"

const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export const useFileDecrypt = () => {
  const { recoverFiles, addRecoverFiles, removeRecoverFile, clearRecoverFiles } = useFileCipher()
  const input = useFileInput(addRecoverFiles)

  const [isDecrypting, setIsDecrypting] = useState(false)

  const decryptFiles = async (key: string): Promise<boolean> => {
    if (recoverFiles.length === 0 || !key) return false

    setIsDecrypting(true)

    try {
      for (const file of recoverFiles) {
        const blob = await decryptFileWithPassword(file, key)
        downloadBlob(blob, file.name.replace(/\.enc$/i, ''))
      }
      clearRecoverFiles()
      return true
    } catch {
      return false
    } finally {
      setIsDecrypting(false)
    }
  }

  return {
    recoverFiles,
    addRecoverFiles,
    removeRecoverFile,
    isDecrypting,
    decryptFiles,
    ...input,
  }
}

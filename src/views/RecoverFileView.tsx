import IconUpload from '@assets/icons/upload.png'
import Title from '@core/component/Title'
import { useRef, useState } from 'react'
import { useFileCipher } from '../utils/hooks/useFileCipher'
import { UploadFile } from '../components/UploadFile'

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toFixed(1)} KB`
  const mb = kb / 1024
  return `${mb.toFixed(1)} MB`
}



const RecoverFileView = () => {
  const [isDragging, setIsDragging] = useState(false)
  const [recoveryKey, setRecoveryKey] = useState('')
  const [showKey, setShowKey] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { recoverFiles, addRecoverFiles, removeRecoverFile } = useFileCipher()

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files.length > 0) {
      addRecoverFiles(e.dataTransfer.files)
      if (error) setError('')
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addRecoverFiles(e.target.files)
      e.target.value = ''
      if (error) setError('')
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (recoverFiles.length === 0) {
      setError('Selecciona al menos un archivo .enc para recuperar.')
      return
    }

    if (!recoveryKey) {
      setError('Ingresa la clave para recuperar los archivos.')
      return
    }

    setError('')
  }

  return (
    <section className="flex flex-col gap-3 w-full">
      <Title title="Cifrador y descifrador de archivos" subtitle="Recuperarlos mediante una clave" />

      <div className="w-full desktop:max-w-[90%] xl:max-w-[70%] flex flex-col gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept=".enc"
          multiple
          onChange={handleFileChange}
          className="hidden"
        />

        <div
          className={`border-2 border-dashed rounded-lg p-8 cursor-pointer transition-all duration-300
            ${isDragging ? 'border-green' : 'border-gray-95 hover:border-green'}
          `}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleClick}
        >
          <div className="flex flex-col items-center justify-center gap-2">
            <img
              src={IconUpload}
              alt="Subir archivos .enc"
              className="w-4 h-auto"
            />
            <div className="flex flex-col gap-0.5 justify-center items-center">
              <h3 className="font-primary-900 text-txt-title2 text-white-50">Elige los archivos .enc</h3>
              <span className="font-primary-300 text-txt-title4 text-gray-80">Arrastra aquí o haz clic para elegir</span>
            </div>
          </div>
        </div>

        {recoverFiles.length > 0 && (
          <ul className="flex flex-col gap-1">
            {recoverFiles.map((file, index) => (
              <UploadFile
                key={`${file.name}-${file.size}-${file.lastModified}`}
                title={file.name}
                size={file.size}
                showDownload={false}
                onRemove={() => removeRecoverFile(index)}
              />
            ))}
          </ul>
        )}

        <form
          onSubmit={handleSubmit}
          className="border border-gray-90 bg-black-70 rounded-lg p-3 flex flex-col gap-1"
        >
          <div className="flex flex-col gap-1">
            <label
              htmlFor="recover-key"
              className="font-secondary-300 text-txt-title4 uppercase text-gray-80 tracking-wider"
            >
              Clave
            </label>
            <input
              id="recover-key"
              type={showKey ? 'text' : 'password'}
              value={recoveryKey}
              onChange={(e) => {
                setRecoveryKey(e.target.value)
                if (error) setError('')
                }}
                autoComplete="current-password"
                className="w-full bg-gray-90 rounded-md px-2 h-5 border border-transparent focus-within:border-gray-70 transition-colors text-white-50 font-secondary-300 text-txt-title4 focus:outline-none"
              />
          </div>

          {error && (
            <p className="font-secondary-300 text-txt-title4 text-theme-red">
              {error}
            </p>
          )}

          <button
            type="submit"
            className={`w-fit mt-0.5 px-2.5 py-1 rounded-sm font-primary-600 text-txt-title3 text-black-60 transition-colors cursor-pointer ${
              recoverFiles.length > 0 && recoveryKey.length > 0
                ? 'bg-theme-green-light hover:brightness-105'
                : 'bg-[#789d3e] hover:bg-theme-green-light'
            }`}
          >
            Recuperar archivos
          </button>
        </form>
      </div>
    </section>
  )
}

export default RecoverFileView

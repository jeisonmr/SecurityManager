import IconUpload from '@assets/icons/upload.png'
import Title from '@core/component/Title'
import { useRef, useState } from 'react'
import { useFileCipher } from '../utils/hooks/useFileCipher'

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toFixed(1)} KB`
  const mb = kb / 1024
  return `${mb.toFixed(1)} MB`
}

const PasswordMaskIcon = () => (
  <span
    aria-hidden="true"
    className="inline-flex items-center justify-center gap-[0.25rem] bg-[#dc4444] rounded-[0.4rem] px-[0.6rem] py-[0.45rem]"
  >
    <span className="w-[0.3rem] h-[0.3rem] rounded-full bg-theme-white" />
    <span className="w-[0.3rem] h-[0.3rem] rounded-full bg-theme-white" />
    <span className="w-[0.3rem] h-[0.3rem] rounded-full bg-theme-white" />
    <span className="w-[0.15rem] h-[1rem] bg-theme-white rounded-full ml-[0.1rem]" />
  </span>
)

const TrashIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
)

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
              <li
                key={`${file.name}-${file.size}-${file.lastModified}`}
                className="flex items-center justify-between gap-2 bg-black-70 border border-gray-90 rounded-lg px-2 py-1.2"
              >
                <span className="text-white-50 font-secondary-300 text-txt-title3 truncate">
                  {file.name}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-gray-70 font-secondary-300 text-txt-title4">
                    {formatFileSize(file.size)}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeRecoverFile(index)}
                    aria-label={`Eliminar ${file.name}`}
                    className="p-0.8 rounded-md border border-gray-90 bg-gray-95/40 text-gray-80 hover:border-theme-red hover:text-theme-red transition-colors cursor-pointer"
                  >
                    <TrashIcon />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <form
          onSubmit={handleSubmit}
          className="border border-gray-90 bg-black-70 rounded-lg p-3 flex flex-col gap-2"
        >
          <div className="flex flex-col gap-0.8">
            <label
              htmlFor="recover-key"
              className="font-secondary-300 text-txt-title4 uppercase text-gray-80 tracking-wider"
            >
              CLAVE
            </label>
            <div className="flex items-center gap-1 w-full bg-gray-90 rounded-md px-2 h-5 border border-transparent focus-within:border-gray-70 transition-colors">
              <input
                id="recover-key"
                type={showKey ? 'text' : 'password'}
                value={recoveryKey}
                onChange={(e) => {
                  setRecoveryKey(e.target.value)
                  if (error) setError('')
                }}
                autoComplete="current-password"
                className="w-full bg-transparent text-white-50 font-secondary-300 text-txt-title4 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowKey((prev) => !prev)}
                aria-label={showKey ? 'Ocultar clave' : 'Mostrar clave'}
                className="shrink-0 cursor-pointer flex items-center justify-center focus:outline-none"
              >
                <PasswordMaskIcon />
              </button>
            </div>
          </div>

          {error && (
            <p className="font-secondary-300 text-txt-title4 text-theme-red">
              {error}
            </p>
          )}

          <button
            type="submit"
            className={`w-fit mt-0.5 px-2.5 py-1.2 rounded-md font-primary-600 text-txt-title3 text-black-60 transition-colors cursor-pointer ${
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

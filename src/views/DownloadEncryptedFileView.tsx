import Title from '@core/component/Title'
import { Link } from 'react-router'
import { useFileCipher, type EncryptedFileItem } from '../utils/hooks/useFileCipher'

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toFixed(1)} KB`
  const mb = kb / 1024
  return `${mb.toFixed(1)} MB`
}

const DownloadIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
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

const DownloadEncryptedFileView = () => {
  const { encryptedFiles, removeEncryptedFile } = useFileCipher()

  const handleDownload = (item: EncryptedFileItem) => {
    const url = URL.createObjectURL(item.blob)
    const link = document.createElement('a')
    link.href = url
    link.download = item.name
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <section className="flex flex-col gap-4 w-full">
      <Title title="Cifrador y descifrador de archivos" subtitle="Descargar archivo cifrado" />

      <div className="w-full desktop:max-w-[90%] xl:max-w-[70%] flex flex-col gap-1.5">
        {encryptedFiles.length === 0 ? (
          <div className="border border-gray-90 bg-black-70 rounded-lg p-3">
            <h4 className="text-txt-title2 font-secondary-300 text-gray-80">
              No hay archivos cifrados disponibles.{' '}
              <Link
                to="/cifrador-y-descifrador-de-archivos/cifrar-archivo"
                className="underline text-[#0dd2f5] hover:text-theme-blue transition-colors"
              >
                Cifra tus archivos
              </Link>
              .
            </h4>
          </div>
        ) : (
          <ul className="flex flex-col gap-1">
            {encryptedFiles.map((file, index) => (
              <li
                key={`${file.name}-${index}`}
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
                    onClick={() => handleDownload(file)}
                    className="inline-flex items-center gap-0.6 bg-theme-green-light text-black-60 font-secondary-600 text-txt-title4 px-1.5 py-0.8 rounded-md hover:brightness-105 transition-all cursor-pointer"
                  >
                    <DownloadIcon />
                    Descargar
                  </button>

                  <button
                    type="button"
                    onClick={() => removeEncryptedFile(index)}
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
      </div>
    </section>
  )
}

export default DownloadEncryptedFileView

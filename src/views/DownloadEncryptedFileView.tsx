import Title from '@core/component/Title'
import { Link } from 'react-router'
import { useFileCipher, type EncryptedFileItem } from '../utils/hooks/useFileAdd'
import { UploadFile } from '@components/UploadFile'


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
              <UploadFile
                key={`${file.name}-${index}`}
                title={file.name}
                size={file.size}
                showDownload={true}
                onDownload={() => handleDownload(file)}
                onRemove={() => removeEncryptedFile(index)}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default DownloadEncryptedFileView

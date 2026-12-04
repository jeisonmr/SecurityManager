import IconUpload from '@assets/icons/upload.png';
import Title from '@core/component/Title';
import { useState, useRef } from 'react';
import { Link } from 'react-router';
import { useFileCipher } from '@utils/hooks/useFileCipher';
import { UploadFile } from '../components/uploadFile';

const SelectFilesView = () => {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { files, addFiles, removeFile } = useFileCipher()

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
      addFiles(e.dataTransfer.files)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(e.target.files)
      e.target.value = ''
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <section className="flex flex-col gap-3">
      <Title title="Cifrador y descifrador de archivos" subtitle="Seleccionar archivo" />
      <div className="w-full desktop:max-w-[90%] xl:max-w-[70%] flex flex-col gap-2">
        <input
          ref={fileInputRef}
          type="file"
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
              alt="Subir archivos"
              className="w-4 h-auto"
            />
            <div className="flex flex-col gap-0.5 justify-center items-center">
              <h3 className="font-primary-900 text-txt-title2 text-white-50">Seleccionar archivos</h3>
              <span className="font-primary-300 text-txt-title4 text-gray-80">Arrastra aquí o haz clic para elegir</span>
            </div>
          </div>
        </div>

        {files.length > 0 && (
          <div className="flex flex-col gap-2">
            <ul className="flex flex-col gap-1">
              {files.map((file, index) => (
                <UploadFile
                  key={`${file.name}-${file.size}-${file.lastModified}`}
                  title={file.name}
                  size={file.size}
                  onRemove={() => removeFile(index)}
                />
              ))}
            </ul>

            <Link
              to="/cifrador-y-descifrador-de-archivos/cifrar-archivo"
              className="w-fit inline-flex items-center gap-0.5 bg-theme-green-light text-black-60 font-primary-600 text-txt-title3 px-2 py-1.2 rounded-md hover:brightness-105 transition-all cursor-pointer"
            >
              Continuar a cifrar →
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default SelectFilesView
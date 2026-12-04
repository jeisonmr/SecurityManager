import IconUpload from '@assets/icons/upload.png'
import Title from '@core/component/Title'
import { useState, useRef } from 'react'

const SelectFilesView = () => {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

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
    const files = e.dataTransfer.files
    if (files.length > 0 && fileInputRef.current) {
      fileInputRef.current.files = files
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <section className="flex flex-col gap-4">
      <Title title="Cifrador y descifrador de archivos" subtitle="Seleccionar archivo" />
      <div className="w-full desktop:max-w-[90%] xl:max-w-[70%]">
        <input
          ref={fileInputRef}
          type="file"
          multiple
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
            <p className="flex flex-col gap-0.5 justify-center items-center">
              <h3 className="font-primary-900 text-txt-title2 text-white-50">Seleccionar archivos</h3>
              <span className="font-primary-300 text-txt-title4 text-gray-80">Arrastra aquí o haz clic para elegir</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SelectFilesView
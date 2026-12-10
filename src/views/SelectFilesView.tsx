import IconUpload from '@assets/icons/upload.png';
import Title from '@core/component/Title';
import { Link } from 'react-router';
import { UploadFile } from '@components/UploadFile';
import { useFileEncrypt } from '@utils/hooks/useFileEncrypt';

const SelectFilesView = () => {
  const { isDragging, fileInputRef, files, removeFile, handleDragOver, handleDragLeave, handleDrop, handleFileChange, handleClick } = useFileEncrypt();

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
              className="w-fit inline-flex items-center gap-0.5 bg-theme-green-light text-black-60 font-primary-600 text-txt-title3 px-2.5 py-1  rounded-md hover:brightness-105 transition-all cursor-pointer"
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
import { IconTrash, IconDownload } from "@data/data";

interface UploadFileProps {
  title: string;
  size: number | string;
  showDownload?: boolean;
  onRemove: () => void;
  onDownload?: () => void;
}

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
};


export const UploadFile = ({
  title,
  size,
  showDownload = false,
  onRemove,
  onDownload,
}: UploadFileProps) => {
  const formattedSize = typeof size === "number" ? formatFileSize(size) : size;

  return (
    <li className="flex items-center justify-between gap-2 bg-black-70 border border-gray-90 rounded-md px-2 py-2">
      <span className="text-white-50 font-secondary-300 text-txt-title3 truncate">
        {title}
      </span>

      <div className="flex items-center gap-1.5 shrink-0">
        <span className="text-gray-70 font-secondary-300 text-txt-title4">
          {formattedSize}
        </span>

        {showDownload && (
          <button
            type="button"
            onClick={onDownload}
            className="inline-flex items-center gap-0.5 bg-theme-green-light text-black-60 font-secondary-600 text-txt-title4 px-2.5 py-1 rounded-sm hover:brightness-105 transition-all cursor-pointer"
          >
            <span dangerouslySetInnerHTML={{ __html: IconDownload }} />
            Descargar
          </button>
        )}

        <button
          type="button"
          onClick={onRemove}
          aria-label={`Eliminar ${title}`}
          className="p-0.5 rounded-sm border border-gray-90 bg-gray-95/40 text-gray-80 hover:border-theme-red hover:text-theme-red transition-colors cursor-pointer"
        >
          <span dangerouslySetInnerHTML={{ __html: IconTrash }} />
        </button>
      </div>
    </li>
  );
};

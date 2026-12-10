import { useState } from "react"
import { Link, useNavigate } from "react-router"
import Title from "../core/component/Title"
import { useFileEncrypt } from "../utils/hooks/useFileEncrypt"

const EncryptFilePasswordView = () => {
  const navigate = useNavigate()
  const { files, encryptFiles, isEncrypting, encryptError } = useFileEncrypt()
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword] = useState(false)
  const [showConfirmPassword] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (files.length === 0) {
      setError("Primero selecciona al menos un archivo para cifrar.")
      return
    }

    if (!password || !confirmPassword) {
      setError("Por favor, completa ambos campos de contraseña.")
      return
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.")
      return
    }

    const ok = await encryptFiles(password)
    if (ok) {
      setPassword("")
      setConfirmPassword("")
      setError("")
      navigate("/cifrador-y-descifrador-de-archivos/descargar-archivo-cifrado")
    } else {
      setError(encryptError || "No se pudieron cifrar los archivos.")
    }
  }

  return (
    <section className="flex flex-col gap-4 w-full">
      <Title title="Cifrador y descifrador de archivos" subtitle="Cifrarlos con una contraseña" />

      <div className="w-full desktop:max-w-[90%] xl:max-w-[70%] border border-gray-90 bg-black-70 rounded-lg p-3 flex flex-col gap-2.5">
        {files.length === 0 ? (
          <h4 className="text-txt-title2 font-secondary-300 text-gray-80">
            No hay archivos seleccionados.{" "}
            <Link
              to="/cifrador-y-descifrador-de-archivos/seleccionar-archivo"
              className="underline text-theme-blue transition-colors"
            >
              Selecciona archivos
            </Link>
            .
          </h4>
        ) : (
          <h4 className="text-txt-title2 font-secondary-300 text-white-50 break-all">
            {files.length} archivo(s)
          </h4>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <div className="flex flex-col gap-0.5">
            <label
              htmlFor="encrypt-password"
              className="font-secondary-300 text-txt-title3 uppercase text-gray-80 tracking-wider"
            >
              CONTRASEÑA
            </label>
            <input
              id="encrypt-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (error) setError("")
              }}
              autoComplete="new-password"
              className="w-full bg-gray-90 rounded-md px-2 h-5 border border-transparent focus-within:border-gray-70 transition-colors text-white-50 font-secondary-300 text-txt-title4 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-0.5">
            <label
              htmlFor="encrypt-confirm-password"
              className="font-secondary-300 text-txt-title3 uppercase text-gray-80 tracking-wider"
            >
              REPETIR CONTRASEÑA
            </label>
            <input
              id="encrypt-confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value)
                if (error) setError("")
              }}
              autoComplete="new-password"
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
            disabled={isEncrypting}
            className={`w-fit mt-0.5 px-2.5 py-1 rounded-md font-primary-600 text-txt-title3 text-black-60 transition-colors ${files.length > 0
              ? "bg-theme-green-light hover:brightness-105"
              : "bg-[#789d3e] hover:bg-theme-green-light"
              } ${isEncrypting ? "opacity-60 cursor-wait" : "cursor-pointer"}`}
          >
            {isEncrypting ? "Cifrando..." : "Cifrar archivos"}
          </button>
        </form>
      </div>
    </section>
  )
}

export default EncryptFilePasswordView

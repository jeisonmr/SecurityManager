import { useState } from "react"
import { Link } from "react-router"
import Title from "../core/component/Title"
import { useFileCipher } from "../utils/hooks/useFileCipher"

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

const EncryptFilePasswordView = () => {
  const { files } = useFileCipher()
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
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

    setError("")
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
              className="underline text-[#0dd2f5] hover:text-theme-blue transition-colors"
            >
              Selecciona archivos
            </Link>
            .
          </h4>
        ) : (
          <h4 className="text-txt-title2 font-secondary-300 text-white-50 break-words">
            {files.length} archivo(s) listo(s):{" "}
            <span className="text-gray-70">
              {files.map((file) => file.name).join(", ")}
            </span>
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
            <div className="flex items-center gap-1 w-full bg-gray-90 rounded-md px-2 h-5 border border-transparent focus-within:border-gray-70 transition-colors">
              <input
                id="encrypt-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (error) setError("")
                }}
                autoComplete="new-password"
                className="w-full bg-transparent text-white-50 font-secondary-300 text-txt-title4 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                className="shrink-0 cursor-pointer flex items-center justify-center focus:outline-none"
              >
                <PasswordMaskIcon />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-0.5">
            <label
              htmlFor="encrypt-confirm-password"
              className="font-secondary-300 text-txt-title3 uppercase text-gray-80 tracking-wider"
            >
              REPETIR CONTRASEÑA
            </label>
            <div className="flex items-center gap-1 w-full bg-gray-90 rounded-md px-2 h-5 border border-transparent focus-within:border-gray-70 transition-colors">
              <input
                id="encrypt-confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value)
                  if (error) setError("")
                }}
                autoComplete="new-password"
                className="w-full bg-transparent text-white-50 font-secondary-300 text-txt-title4 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={showConfirmPassword ? "Ocultar contraseña repetida" : "Mostrar contraseña repetida"}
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
            className={`w-fit mt-0.5 px-2.5 py-1 rounded-md font-primary-600 text-txt-title2 text-black-60 transition-colors cursor-pointer ${files.length > 0
              ? "bg-theme-green-light hover:brightness-105"
              : "bg-[#789d3e] hover:bg-theme-green-light"
              }`}
          >
            Cifrar archivos
          </button>
        </form>
      </div>
    </section>
  )
}

export default EncryptFilePasswordView
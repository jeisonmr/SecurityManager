import Title from "../core/component/Title"
import IconDecrypt from "@assets/icons/decrypt.png"
import IconClean from "@assets/icons/clean.png"
import useEncryptAndDecryptPassword from "../utils/hooks/useEncryptPassword"
import { decryptAuto } from "@scripts/Crypto"
import { useState } from "react"

const DecryptPasswordView = () => {
  const { textPlane, 
          setTextPlane,
          textEncrypt,
          setTextEncrypt,
          countCaracters, 
          setCountCaracters, 
        } = useEncryptAndDecryptPassword();

  const [inactiveTextArea, setInactiveTextArea] = useState(true);

  return (
    <section>
      <Title title="Gestor de contraseñas" subtitle="Desencriptar contraseñas" />
      <div className="flex flex-col gap-4 w-full desktop:max-w-[90%] xl:max-w-[70%]">
        <form 
          action="" 
          className="py-2 w-full"
        >
          <div className="max-md:grid max-md:grid-cols-2 flex justify-between items-center gap-1 max-desktop:gap-2 font-secondary-300 text-txt-title4 text-gray-70">
            <span className="">{countCaracters} Caracteres</span>
            <span className="">Cifrado en local</span>
          </div>

          <hr className="border-gray-90 w-full mt-1 mb-3" />
          <div className="break-all h-3 overflow-y-hidden w-full mb-1">
            <label className="flex gap-1 mb-1 font-primary-300 text-txt-title4 uppercase text-gray-80">
              <span className="inline-block min-w-6">Original:</span> <span className="inline-block line-clamp-2 normal-case text-white-50 font-secondary-600 text-txt-title3">{ textPlane }</span>
            </label>
          </div>
          <textarea 
            value={inactiveTextArea ? textPlane : textEncrypt}
            onChange={(e) => {
              setTextPlane(e.target.value)
              setCountCaracters(e.target.value.length)
            }}
            className="break-all w-full min-h-20 px-2 py-1 focus:outline-none resize-none bg-gray-90 rounded-sm font-secondary-300 text-txt-title2 text-white-50 scrollbar-thumb-lime-50" 
          />
          <div className="max-md:grid flex items-center gap-1 pt-2">
  
            <div className="flex gap-1 flex-1 max-md:justify-start justify-end font-primary-600 text-txt-title3">
              <button 
                className="bg-gray-62 text-gray-70 rounded-sm py-[0.8rem] px-1.5 flex items-center gap-0.5 cursor-pointer"
                type="submit"
                onClick={(e) => {
                  e.preventDefault();
                  setTextEncrypt('');
                  setTextPlane('');
                  setCountCaracters(0);
                  setInactiveTextArea(true);
                }}
              >
                <img src={IconClean} alt="Shield" className="w-1.5 h-1.5" />
                Limpiar
              </button>
              <button 
                className="bg-theme-green-light text-black-60 rounded-sm py-[0.8rem] px-1.5 flex items-center gap-0.5 cursor-pointer"
                type="submit"
                onClick={async(e) => {
                  e.preventDefault()
                  if(textPlane.trim().length > 0){
                    try {
                      setTextEncrypt(await decryptAuto(textPlane))
                    } catch {
                      setTextEncrypt('Error: texto no cifrado o algoritmo no reconocido')
                    }
                  }
                  setInactiveTextArea(false);
                }}
              >
                <img src={IconDecrypt} alt="Shield" className="w-1.5 h-1.5" />
                Desencriptar contraseña
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}

export default DecryptPasswordView
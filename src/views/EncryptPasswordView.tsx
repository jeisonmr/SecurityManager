import Title from "../core/component/Title"
import IconShield from "@assets/icons/shield.png"
import IconEncrypt from "@assets/icons/encrypt.png"
import IconClean from "@assets/icons/clean.png"
import useEncryptAndDecryptPassword from "../utils/hooks/useEncryptPassword"
import { encryptPassword } from "@scripts/Crypto.ts"
import { useState } from "react"
import { copyPassoword } from "../scripts/GeneratorPassword"

const EncryptPasswordView = () => {
  const { textPlane, 
          setTextPlane,
          textEncrypt,
          setTextEncrypt,
          encryptType,
          formatEncryptType, 
          setEncryptType, 
          countCaracters, 
          setCountCaracters,
        } = useEncryptAndDecryptPassword()

  const [inactiveTextArea, setInactiveTextArea] = useState(false);
  const [textBtn, setTextBtn] = useState('Copiar');

  return (
    <section>
      <Title title="Gestor de contraseñas" subtitle="Encriptar contraseñas" />
      <div className="flex flex-col gap-4 desktop:w-[90%] xl:w-[70%]">
        <form 
          action="" 
          className="py-2 w-full"
        >
          <div className="max-md:grid max-md:grid-cols-2 flex justify-between items-center gap-1 max-desktop:gap-2 font-secondary-300 text-txt-title4 text-gray-70">
            <span className="flex items-center gap-0.5">
              <img src={IconShield} alt="Shield" className="w-2 h-2" />
              {formatEncryptType}
            </span>
            <span className="">{countCaracters} Caracteres</span>
            <span className="">Cifrado en local</span>
          </div>

          <hr className="border-gray-90 w-full mt-1 mb-3" />
          <label className="block mb-1 font-primary-300 text-txt-title4 uppercase text-gray-80">
            Contraseña a encriptar: <span className="normal-case text-white-50 font-secondary-600 text-txt-title3">{ textPlane }</span>
          </label>
          <div className="relative">
            <textarea
              value={inactiveTextArea ? textEncrypt : textPlane}
              onChange={(e) => {
                setTextPlane(e.target.value)
                setCountCaracters(e.target.value.length)
              }}
              className="w-full min-h-20 px-2 py-1 focus:outline-none resize-none bg-gray-90 rounded-sm font-secondary-300 text-txt-title2 text-white-50 scrollbar-thumb-lime-50" 
              disabled={inactiveTextArea}
            />
            <button 
              className={`${textEncrypt.length > 0 ? 'block' : 'hidden'} absolute bottom-2 right-2 font-primary-900 text-black-70 text-txt-title4 rounded-lg px-1 py-0.5 bg-theme-green-light cursor-pointer`}
              onClick={(e)=>{
                e.preventDefault();
                copyPassoword(textEncrypt);

                setTextBtn('Copiado ✔️')
                setTimeout(() => {
                setTextBtn('Copiar');
                }, 1000);
              }}
            >
              {textBtn}
            </button>
          </div>
          <div className="max-md:grid flex items-center gap-1 pt-2">
            <select 
              name="cipher" 
              id="cipher"
              className="w-18 bg-gray-62 font-primary-600 text-txt-title3 text-white-50 rounded-sm py-[0.8rem] px-1.5 flex items-center gap-0.5 focus:outline-none cursor-pointer"
              value={encryptType}
              onChange={(e) => {
                setEncryptType(e.target.value)
              }}
            >
              <option value="aes256">AES-256</option>
              <option value="aes128">AES-128</option>
              <option value="xchacha20256">XChaCha20-256</option>
              <option value="xsalsa20256">XSalsa20-256</option>
            </select>
            <div className="flex gap-1 flex-1 max-md:justify-start justify-end font-primary-600 text-txt-title3">
              <button 
                className="bg-gray-62 text-gray-70 rounded-sm py-[0.8rem] px-1.5 flex items-center gap-0.5 cursor-pointer"
                type="submit"
                onClick={(e) => {
                  e.preventDefault();
                  setCountCaracters(0);
                  setTextPlane('');
                  setTextEncrypt("");
                  setInactiveTextArea(false);
                }}
              >
                <img src={IconClean} alt="Shield" className="w-1.5 h-1.5" />
                Limpiar
              </button>
              <button 
                className="bg-theme-green-light text-black-60 rounded-sm py-[0.8rem] px-1.5 flex items-center gap-0.5 cursor-pointer"
                type="submit"
                onClick={async (e) => {
                  e.preventDefault();
                  if(textPlane.trim().length > 0){
                    
                    if(encryptType === 'aes256' || encryptType === 'aes128'){
                      setTextEncrypt( await encryptPassword(textPlane, encryptType));
                    }else if(encryptType === 'xchacha20256' || encryptType === 'xsalsa20256'){
                      console.log(encryptType);
                    }else{
                      return
                    }
                    setInactiveTextArea(true)
                  }
                }}
              >
                <img src={IconEncrypt} alt="Shield" className="w-1.5 h-1.5" />
                Encriptar contraseña
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}

export default EncryptPasswordView
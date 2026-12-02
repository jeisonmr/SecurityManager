
import IconCopy from "@assets/icons/copy.png"
import IconCheck from "@assets/icons/check.png"
import IconGenerate from "@assets/icons/generate.png"
import Button from "@components/Button"
import useGenerationPassword from "@utils/hooks/useGenerationPassword";
import { copyPassoword, passGenerator } from "../scripts/GeneratorPassword";
import { useEffect, useState } from "react";


export const useActiveButton = () =>{
    // Estados para cada opción
  const [lowercase, setLowercase] = useState(true);
  const [uppercase, setUppercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);

  return {
    lowercase,
    uppercase,
    numbers,
    symbols,
    setLowercase,
    setUppercase,
    setNumbers,
    setSymbols,
  }
}

const GenerationPassword = () => {
  const { password, setPassword, length, setLength, entropy, calculateEntropy } = useGenerationPassword();
  const { lowercase, uppercase, numbers, symbols, setLowercase, setUppercase, setNumbers, setSymbols } = useActiveButton();
  const [showCopyIcon, setShowCopyIcon] = useState(true);

  const handleGeneratePassword = () => {
     const characterCount = (lowercase ? 26 : 0) + (uppercase ? 26 : 0) + (numbers ? 10 : 0) + (symbols ? 20 : 0);
     setPassword(passGenerator(length, lowercase, uppercase, numbers, symbols))
     calculateEntropy(characterCount);
   }

   useEffect(() => {
    handleGeneratePassword();
   }, [ lowercase, uppercase, numbers, symbols ]);
  
  return (
    <div className="movil:w-full sm:w-65 md:w-80 xl:w-95 flex flex-col gap-4 border border-gray-95 bg-black-70 rounded-lg p-2">
      <form className="w-full flex flex-col gap-4">
        <div className="flex items-center gap-1">
          <code 
            className="wrap-break-word focus:outline-none border border-gray-95 rounded-md bg-gray-62 px-2 py-2 movil:w-18 tablet:w-55 desktop:w-47 md:w-62 xl:w-full min-h-[6.2rem] font-primary-300 text-white text-txt-title2 "
          >
            {entropy.entropyValue > 0 ? password : "Elige al menos un tipo de carácter"}
          </code>
          <button 
            type="button"
            className="border border-gray-95 p-1 bg-gray-62 hover:bg-gray-38 rounded-md flex items-center justify-center min-w-5.5 h-5.5 cursor-pointer duration-300"
            onClick={handleGeneratePassword}
          >
            <img src={IconGenerate} alt="Copiar" className="min-w-2 h-2" />
          </button>
          <button 
            type="button"
            className="border border-gray-95 p-1 bg-gray-62 hover:bg-gray-38 rounded-md flex items-center justify-center min-w-5.5 h-5.5 cursor-pointer duration-300"
            onClick={() => {
              if(entropy.entropyValue === 0) return;
              copyPassoword(password);
              setShowCopyIcon(false);
              setTimeout(() => {
                setShowCopyIcon(true);
              }, 1000);
            }}
          >
            {
              showCopyIcon ? (
                <img src={IconCopy} alt="Copiar" className="min-w-2 h-2" />
              ) : (
                <img src={IconCheck} alt="Copiar" className="min-w-2 h-2" />
              )
            }
          </button>

        </div>
        <div className="flex flex-col gap-2">
          <div className="flex flex-col-reverse gap-1">
            <div className="w-full h-1 bg-gray-95 rounded-sm relative overflow-hidden">
              <div 
                className={`absolute top-[0.01rem] left-0 w-[30%] h-[0.9rem] ${entropy.colorBar}`}
                style={{ width: `${entropy.entropyValue}%` }}
              ></div>
            </div>
            <span className="text-txt-title4 font-secondary-300">
              {entropy.text} - {entropy.entropyValue.toFixed(1)} bits de entropía
            </span>
          </div>
          <div>
          <label className="text-txt-title4 uppercase font-secondary-300">Longitud: {length}</label>
          <input 
            type="range" 
            name="length" 
            id="length" 
            min="8" 
            max="64" 
            defaultValue={20} 
            className="w-full accent-green"
            onChange={(e)=>{
              handleGeneratePassword();
              setLength(parseInt(e.target.value));
            }}
          />
          </div>
        </div>
        <div className="flex gap-1 flex-wrap">
          <Button 
            setFuntion={setUppercase} 
            setValue={uppercase}
            title="Minúsculas" 
            themeButton="ThemeButtonA" 
          />
          <Button 
            setFuntion={setLowercase} 
            setValue={lowercase}
            title="Mayúsculas" 
            themeButton="ThemeButtonA" 
          />
          <Button 
            setFuntion={setNumbers} 
            setValue={numbers}
            title="Números" 
            themeButton="ThemeButtonA" 
          />
          <Button 
            setFuntion={setSymbols} 
            setValue={symbols}
            title="Símbolos" 
            themeButton="ThemeButtonA" 
          />
        </div>
      </form>
    </div>
  )
}

export default GenerationPassword

import IconCopy from "@assets/icons/copy.png"
import IconGenerate from "@assets/icons/generate.png"
import Button from "@components/Button"
import useGenerationPassword from "@utils/hooks/useGenerationPassword";
import { copyPassoword } from "../scripts/GeneratorPassword";

const GenerationPassword = () => {
  const { password, setPassword, length, setLength, entropy, setEntropy, strength, setStrength } = useGenerationPassword();
  return (
    <div className="flex flex-col gap-4 border border-gray-95 bg-black-70 rounded-lg p-2">
      <form className="flex flex-col gap-4">
        <div className="flex items-center gap-1">
          <code 
            className="focus:outline-none border border-gray-95 rounded-md bg-gray-62 px-2 py-2 w-full h-auto font-primary-300 text-white text-txt-title2"
            onChange={() => copyPassoword(password)}
          >
            {password}
          </code>
          <button 
            type="button"
            className="border border-gray-95 p-1 bg-gray-62 rounded-md flex items-center justify-center w-fit h-6 cursor-pointer"
          >
            <img src={IconGenerate} alt="Copiar" className="min-w-2 h-2" />
          </button>
          <button 
            type="button"
            className="border border-gray-95 p-1 bg-gray-62 rounded-md flex items-center justify-center w-fit h-6 cursor-pointer"
          >
            <img src={IconCopy} alt="Copiar" className="min-w-2 h-2" />
          </button>

        </div>
        <div className="flex flex-col gap-2">
          <div>
            <div className="w-full h-1 bg-gray-95 rounded-sm relative overflow-hidden">
              <div className="absolute top-[0.01rem] left-0 w-[30%] h-[0.9rem] bg-primary  bg-amber-200"></div>
            </div>
            <span className="text-txt-description1 uppercase font-secondary-300">'20' bits de entropía</span>
          </div>
          <div>
          <label className="text-txt-title4 uppercase font-secondary-300">Longitud: 20</label>
          <input 
            type="range" 
            name="length" 
            id="length" 
            min="8" 
            max="64" 
            defaultValue={20} 
            className="w-full accent-green"
          />
          </div>
        </div>
        <div className="flex gap-1 flex-wrap">
          <Button title="Minúsculas" themeButton="ThemeButtonA" />
          <Button title="Mayúsculas" themeButton="ThemeButtonA" />
          <Button title="Números" themeButton="ThemeButtonA" />
          <Button title="Símbolos" themeButton="ThemeButtonA" />
        </div>
      </form>
    </div>
  )
}

export default GenerationPassword
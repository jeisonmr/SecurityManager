export interface colorBarProps {
  text: string;
  colorBar: string;
  entropyValue: number;
}

// Constantes.
// 82 caracteres en total
const mayuscula:string = "ABCDEFGHIJKLMNOPQRSTUVWXYZ" ;
const minuscula:string = "abcdefghijklmnopqrstuvwxyz" ;
const numero:string = "1234567890" ;
const caracteres:string = "!@#$%^&*()_[]{}<>/?~";

// Funcionalidad para copiar la contraseña generada.
const copyPassoword = (value:string):void => {
  if(value === undefined) return
  navigator.clipboard.writeText(value);
};

const passGenerator = (longitud:number, may:boolean, min:boolean, num:boolean, car:boolean):string | any => {
  try {
    if(may || min || num || car){
      const diccionario:string = `${may ? mayuscula : ""}${min ? minuscula : ""}${num ? numero : ""}${car ? caracteres : ""}`;

      const valores = new Uint32Array(longitud);
      crypto.getRandomValues(valores);
    
      return Array.from(valores, valor =>
        diccionario[valor % diccionario.length]
      ).join('') as string;
    }
    
  } catch (error) {
    console.log(`Debe habilitar al menos una opción para generar una contraseña. Se aconseja que sea con una longitu minma e `);
  }
}

const getEntropy = (length:number, characterCount:number) =>{
  const entropy = length * Math.log2(characterCount);
  if(characterCount === 0){
    return {
      text: "Débil",
      colorBar: "bg-theme-red",
      entropyValue: 0
    };
  }else{

    return colorBar(entropy);
  }
}


const colorBar = (entropy:number): colorBarProps => {
    
  if (entropy >= 100){
    return {text: "Muy Fuerte", colorBar: "bg-theme-green", entropyValue: entropy};
  }
  else if (entropy >= 70) {
    return {text: "Fuerte", colorBar: "bg-theme-green-light", entropyValue: entropy};
  }
  else if (entropy >= 50) {
    return {text: "Moderada", colorBar: "bg-theme-blue", entropyValue: entropy};
  }else{
    return {text: "Débil", colorBar: "bg-theme-red", entropyValue: entropy};
  }
};


export { getEntropy, colorBar, copyPassoword, passGenerator };
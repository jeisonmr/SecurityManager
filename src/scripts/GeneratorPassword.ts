export interface EntropyMessage {
  text: string;
  colorBar: string;
}

// Constantes.
// 82 caracteres en total
const mayuscula:string = "ABCDEFGHIJKLMNOPQRSTUVWXYZ" ;
const minuscula:string = "abcdefghijklmnopqrstuvwxyz" ;
const numero:string = "1234567890" ;
const caracteres:string = "!@#$%^&*()_[]{}<>/?~";

// Funcionalidad para copiar la contraseña generada.
export const copyPassoword = (value:string):void => {
  if(value === undefined) return
  navigator.clipboard.writeText(value);
};

export const passGenerator = (longitud:number, may:boolean, min:boolean, num:boolean, car:boolean):string | any => {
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

const getEntropy = (length:number, characterCount:number): EntropyMessage =>{
  const entropy = length * Math.log2(characterCount);  
  return colorBar(entropy);
}


const colorBar = (entropy:number): EntropyMessage => {
    
  if (entropy >= 100){
    return {text: "Muy Fuerte", colorBar: "accent-theme-green"};
  }
  else if (entropy >= 70) {
    return {text: "Fuerte", colorBar: "accent-theme-green-light"};
  }
  else if (entropy >= 10) {
    return {text: "Moderada", colorBar: "accent-theme-blue"};
  }else{
    return {text: "Débil", colorBar: "accent-theme-red"};
  }
};


export { getEntropy, showEntropyMessage };
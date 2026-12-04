
export const aBase64 = (buffer: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(buffer)));
export const desdeBase64 = (base64: string) => Uint8Array.from(atob(base64), c => c.charCodeAt(0));

// Encriptación AES [256 - 128].
export const encryptPassword = async (text: string, bitAES: string):Promise<string> =>{
  const bits = {
    "aes256": 256,
    "aes128": 128,
  }
  const encoder = new TextEncoder();

  const passwordAES = await crypto.subtle.generateKey(
    {name: "AES-GCM", length: bits[bitAES as keyof typeof bits] || 256},
    true,
    ["encrypt"]
  );

  const keyBytes = new Uint8Array(await crypto.subtle.exportKey("raw", passwordAES));
  const iv = crypto.getRandomValues(new Uint8Array(12));

  const cryptoBuffer = await crypto.subtle.encrypt(
    {name: "AES-GCM", iv: iv},
    passwordAES,
    encoder.encode(text)
  );

  const cryptoBytes = new Uint8Array(cryptoBuffer);

  const packEncrypt = new Uint8Array(1 + keyBytes.length + iv.length + cryptoBytes.length);
  packEncrypt[0] = keyBytes.length; // Guardamos si es 16 (AES-128), 24 (AES-192) o 32 (AES-256)
  packEncrypt.set(keyBytes, 1);
  packEncrypt.set(iv, 1 + keyBytes.length);
  packEncrypt.set(cryptoBytes, 1 + keyBytes.length + iv.length);

  return aBase64(packEncrypt as any);
}




// Desencriptador AES [256 - 128]
export const desencriptarTodoEnUno = async (textoEncriptadoBase64:string):Promise<string> => {
  const decoder = new TextDecoder();
  const paquete = desdeBase64(textoEncriptadoBase64);

  // Paso 1: Leer el primer byte para saber automáticamente si fue AES-128, 192 o 256
  const largoLlave = paquete[0];

  // Paso 2: Extraer cada pieza según su posición
  const inicioIV = 1 + largoLlave;
  const inicioDatos = inicioIV + 12;

  const llaveBytes = paquete.slice(1, inicioIV);
  const iv = paquete.slice(inicioIV, inicioDatos);
  const datosEncriptados = paquete.slice(inicioDatos);

  // Paso 3: Reconstruir la llave AES
  const claveAES = await crypto.subtle.importKey(
    "raw",
    llaveBytes,
    { name: "AES-GCM" },
    false,
    ["decrypt"]
  );

  // Paso 4: Desencriptar y devolver el texto plano original
  const descifradoBuffer = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: iv },
    claveAES,
    datosEncriptados
  );

  return decoder.decode(descifradoBuffer);
}
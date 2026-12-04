import _sodium from 'libsodium-wrappers';

// Identificadores de algoritmo (magic bytes) para autodetectar el cifrado
export const ALGO_ID = {
  AES256: 0x01,
  AES128: 0x02,
  XCHACHA: 0x03,
  XSALSA: 0x04,
} as const;

// Encriptación del tipo AES [256 - 128].
export const encryptPassword = async (text: string, bitAES: string): Promise<string> => {
  const aBase64 = (buffer: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(buffer)));
  const bits = {
    "aes256": 256,
    "aes128": 128,
  }
  const encoder = new TextEncoder();

  const passwordAES = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: bits[bitAES as keyof typeof bits] || 256 },
    true,
    ["encrypt"]
  );

  const keyBytes = new Uint8Array(await crypto.subtle.exportKey("raw", passwordAES));
  const iv = crypto.getRandomValues(new Uint8Array(12));

  const cryptoBuffer = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: iv },
    passwordAES,
    encoder.encode(text)
  );

  const cryptoBytes = new Uint8Array(cryptoBuffer);

  // Formato: [algoId(1B) + keyLength(1B) + keyBytes + iv(12B) + cryptoBytes]
  const packEncrypt = new Uint8Array(2 + keyBytes.length + iv.length + cryptoBytes.length);
  packEncrypt[0] = bitAES === "aes128" ? ALGO_ID.AES128 : ALGO_ID.AES256;
  packEncrypt[1] = keyBytes.length; // Guardamos si es 16 (AES-128), 24 (AES-192) o 32 (AES-256)
  packEncrypt.set(keyBytes, 2);
  packEncrypt.set(iv, 2 + keyBytes.length);
  packEncrypt.set(cryptoBytes, 2 + keyBytes.length + iv.length);

  return aBase64(packEncrypt.buffer as ArrayBuffer);
}


// Desencriptador del tipo AES [256 - 128]
export const decryptPassword = async (textEncryptBase64: string): Promise<string> => {
  const desdeBase64 = (base64: string) => Uint8Array.from(atob(base64), c => c.charCodeAt(0));
  const decoder = new TextDecoder();
  const packEncrypt = desdeBase64(textEncryptBase64);

  // Paso 1: Verificar que el paquete fue cifrado con AES
  const algoId = packEncrypt[0];
  if (algoId !== ALGO_ID.AES256 && algoId !== ALGO_ID.AES128) {
    throw new Error("El texto no fue cifrado con AES-256 o AES-128");
  }

  // Paso 2: Leer el segundo byte para saber automáticamente si fue AES-128, 192 o 256
  const keyLength = packEncrypt[1];

  // Paso 3: Extraer cada pieza según su posición
  const initIV = 2 + keyLength;
  const initDate = initIV + 12;

  const keyBytes = packEncrypt.slice(2, initIV);
  const iv = packEncrypt.slice(initIV, initDate);
  const datesEncryp = packEncrypt.slice(initDate);

  // Paso 4: Reconstruir la llave AES
  const passwordAES = await crypto.subtle.importKey(
    "raw",
    keyBytes,
    { name: "AES-GCM" },
    false,
    ["decrypt"]
  );

  // Paso 5: Desencriptar y devolver el texto plano original
  const decryptBuffer = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: iv },
    passwordAES,
    datesEncryp
  );

  return decoder.decode(decryptBuffer);
}


// Encriptación del tipo XChaCha20-256 (autocontenida, sin clave maestra)
export const encryptXChaCha = async (textPlane: string): Promise<string> => {
  await _sodium.ready;
  const sodium = _sodium;

  const password = sodium.crypto_aead_xchacha20poly1305_ietf_keygen();
  const nonce = sodium.randombytes_buf(sodium.crypto_aead_xchacha20poly1305_ietf_NPUBBYTES);
  const mesaggeBytes = sodium.from_string(textPlane);

  const encrypt = sodium.crypto_aead_xchacha20poly1305_ietf_encrypt(
    mesaggeBytes,
    null, // Sin datos adicionales
    null, // nsec siempre null
    nonce,
    password
  );

  // Formato: [algoId(1B) + password(32B) + nonce(24B) + encrypt]
  const packEncrypt = new Uint8Array(1 + password.length + nonce.length + encrypt.length);
  packEncrypt[0] = ALGO_ID.XCHACHA;
  packEncrypt.set(password, 1);
  packEncrypt.set(nonce, 1 + password.length);
  packEncrypt.set(encrypt, 1 + password.length + nonce.length);

  return sodium.to_base64(packEncrypt);
};


// Desencriptación del tipo XChaCha20-256
export const decryptXChaCha = async (packEncryptBase64: string): Promise<string> => {
  await _sodium.ready;
  const sodium = _sodium;

  const packEncrypt = sodium.from_base64(packEncryptBase64);

  if (packEncrypt[0] !== ALGO_ID.XCHACHA) {
    throw new Error("El texto no fue cifrado con XChaCha20-256");
  }

  const keyLength = sodium.crypto_aead_xchacha20poly1305_ietf_KEYBYTES; // 32 bytes
  const nonceLength = sodium.crypto_aead_xchacha20poly1305_ietf_NPUBBYTES; // 24 bytes

  // Extraer cada pieza según su posición
  const initNonce = 1 + keyLength;
  const initData = initNonce + nonceLength;

  const password = packEncrypt.slice(1, initNonce);
  const nonce = packEncrypt.slice(initNonce, initData);
  const encrypt = packEncrypt.slice(initData);

  const decrypt = sodium.crypto_aead_xchacha20poly1305_ietf_decrypt(
    null,
    encrypt,
    null,
    nonce,
    password
  );

  return sodium.to_string(decrypt);
};


// Encriptación del tipo XSalsa20-256 (autocontenida, sin clave maestra)
export const encryptXSalsa = async (textPlane: string): Promise<string> => {
  await _sodium.ready;
  const sodium = _sodium;

  const password = sodium.crypto_secretbox_keygen();
  const nonce = sodium.randombytes_buf(sodium.crypto_secretbox_NONCEBYTES);
  const mesaggeBytes = sodium.from_string(textPlane);

  const encrypt = sodium.crypto_secretbox_easy(mesaggeBytes, nonce, password);

  // Formato: [algoId(1B) + password(32B) + nonce(24B) + encrypt]
  const packEncrypt = new Uint8Array(1 + password.length + nonce.length + encrypt.length);
  packEncrypt[0] = ALGO_ID.XSALSA;
  packEncrypt.set(password, 1);
  packEncrypt.set(nonce, 1 + password.length);
  packEncrypt.set(encrypt, 1 + password.length + nonce.length);

  return sodium.to_base64(packEncrypt);
};


// Desencriptación del tipo XSalsa20-256
export const decryptXSalsa = async (packEncryptBase64: string): Promise<string> => {
  await _sodium.ready;
  const sodium = _sodium;

  const packEncrypt = sodium.from_base64(packEncryptBase64);

  if (packEncrypt[0] !== ALGO_ID.XSALSA) {
    throw new Error("El texto no fue cifrado con XSalsa20-256");
  }

  const keyLength = sodium.crypto_secretbox_KEYBYTES; // 32 bytes
  const nonceLength = sodium.crypto_secretbox_NONCEBYTES; // 24 bytes

  // Extraer cada pieza según su posición
  const initNonce = 1 + keyLength;
  const initData = initNonce + nonceLength;

  const password = packEncrypt.slice(1, initNonce);
  const nonce = packEncrypt.slice(initNonce, initData);
  const encrypt = packEncrypt.slice(initData);

  const decrypt = sodium.crypto_secretbox_open_easy(encrypt, nonce, password);

  return sodium.to_string(decrypt);
};


// Encriptador automático: despacha según el tipo seleccionado en el select
export const encryptAuto = async (text: string, type: string): Promise<string> => {
  switch (type) {
    case "aes128":
      return encryptPassword(text, "aes128");
    case "aes256":
      return encryptPassword(text, "aes256");
    case "xchacha20256":
      return encryptXChaCha(text);
    case "xsalsa20256":
      return encryptXSalsa(text);
    default:
      throw new Error("Tipo de cifrado no soportado");
  }
};


// Desencriptador automático: lee el magic byte y ejecuta la función correspondiente
export const decryptAuto = async (textEncryptBase64: string): Promise<string> => {
  // Normalizar base64 URL-safe (-_) a estándar (+/) para poder leer el primer byte
  const normalized = textEncryptBase64.replace(/-/g, '+').replace(/_/g, '/');
  const bytes = Uint8Array.from(atob(normalized), c => c.charCodeAt(0));
  const algoId = bytes[0];

  switch (algoId) {
    case ALGO_ID.AES256:
    case ALGO_ID.AES128:
      return decryptPassword(textEncryptBase64);
    case ALGO_ID.XCHACHA:
      return decryptXChaCha(textEncryptBase64);
    case ALGO_ID.XSALSA:
      return decryptXSalsa(textEncryptBase64);
    default:
      throw new Error("Algoritmo de cifrado no reconocido");
  }
};

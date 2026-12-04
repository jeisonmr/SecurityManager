import { useState } from "react"

const useEncryptAndDecryptPassword = () => {
  const [textPlane, setTextPlane] = useState<string>("");
  const [textEncrypt, setTextEncrypt] = useState<string>("");
  const [encryptType, setEncryptType] = useState("aes256");
  const [countCaracters, setCountCaracters] = useState(0);

  const formatValues = {
    "aes256": "AES-256",
    "aes128": "AES-128",
    "xchacha20256": "XChaCha20-256",
    "xsalsa20256": "XSalsa20-256",
  }
  
  const formatEncryptType = formatValues[encryptType as keyof typeof formatValues];
  

  return {
    textPlane,
    setTextPlane,
    textEncrypt,
    setTextEncrypt,
    setEncryptType,
    encryptType,
    formatEncryptType,
    countCaracters,
    setCountCaracters,
  }
}

export default useEncryptAndDecryptPassword
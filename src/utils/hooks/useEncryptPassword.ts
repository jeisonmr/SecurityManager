import { useState } from "react"

const useEncryptAndDecryptPassword = () => {
  const [textPlane, setTextPlane] = useState<string>("");
  const [textEncrypt, setTextEncrypt] = useState<string>("");
  const [encryptType, setEncryptType] = useState("aes256");
  const [countCaracters, setCountCaracters] = useState(0);

  const formatValues = {
    "aes256": "AES 256 bit",
    "aes128": "AES 128 bit",
    "xchacha20256": "XChaCha20 256 bit",
    "xsalsa20256": "XSalsa20 256 bit",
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
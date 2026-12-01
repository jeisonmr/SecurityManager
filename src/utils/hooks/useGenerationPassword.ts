import { useState } from "react";

const useGenerationPassword = () => {
  const [password, setPassword] = useState<string>("JOxH*w_KW9R2J]DNDL*Iv@NOsb.{hF[v6)&@+-vHml5JOxH*w_KW9R2J]DNDL*Iv@NOsb.{hF[v6)&@+-vHml5JOxH*w_KW9R2J]DNDL*Iv@NOsb.{hF[v6)&@+-vHml5");
  const [length, setLength] = useState<number>(20);
  const [entropy, setEntropy] = useState<number>(20);
  const [strength, setStrength] = useState<string>("weak");

  // setPassword(() => '');
  
  return {
    password,
    length,
    entropy,
    strength,
    setPassword,
    setLength,
    setEntropy,
    setStrength,
  };
};

export default useGenerationPassword;
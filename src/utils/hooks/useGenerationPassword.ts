import { useState } from "react";
import { getEntropy } from "@scripts/GeneratorPassword";
import type { colorBarProps } from "@scripts/GeneratorPassword";

const useGenerationPassword = () => {
  const [password, setPassword] = useState<string>("");
  const [length, setLength] = useState<number>(20);
  const [entropy, setEntropy] = useState<colorBarProps>({
    text: "Débil",
    colorBar: "accent-theme-red",
    entropyValue: 1
  });
  const [strength, setStrength] = useState<string>("weak");

  const calculateEntropy = (characterCount: number) => {
    const result = getEntropy(length, characterCount);
    setEntropy(result);
    setStrength(result.text.toLowerCase());
  };
  
  return {
    password,
    length,
    entropy,
    strength,
    setPassword,
    setLength,
    setEntropy,
    setStrength,
    calculateEntropy,
  };
};

export default useGenerationPassword;
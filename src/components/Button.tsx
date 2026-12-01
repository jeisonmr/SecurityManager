import { useState } from "react";

interface ButtonProps {
  title?: string;
  styles?: string;
  setFuntion?: () => void;
  set?: string | number | boolean;
  themeButton?: string;
}

const useActive = () => {
  const [active, setActive] = useState<boolean>(false);
  return { active, setActive };
}



const Button = ({ title, styles, setFuntion, set, themeButton }: ButtonProps) => {

  const { active, setActive } = useActive();

  
  return (
    <button 
    className={`${themeButton} ${active ? 'active' : ''}`}
    onClick={(e) => {
      e.preventDefault();
      setActive(!active)
      console.log(title);
      }}
    >
      {title}
    </button>
  )
}

export default Button;
export { useActive };
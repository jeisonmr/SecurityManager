import { useState } from "react";
interface ButtonProps {
  title?: string;
  styles?: string;
  setFuntion?: (newValue: boolean) => void;
  setValue?: boolean;
  themeButton?: string;
  callback?: () => void;
}

const useActive = () => {
  const [active, setActive] = useState<boolean>(false);
  return { active, setActive };
}

const Button = ({ title, styles, setFuntion, setValue, themeButton, callback }: ButtonProps) => {

  const { active, setActive } = useActive();
  const currentState = setValue !== undefined ? setValue : active;
  
  return (
    <button 
    className={`${themeButton} ${styles} ${currentState ? 'active' : ''}`}
    onClick={(e) => {
      e.preventDefault();
      const newState = !currentState;
      setActive(newState);
      setFuntion?.(newState);
      callback?.();
    }}
    >
      {title}
    </button>
  )
}

export default Button;
export { useActive };
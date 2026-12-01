import { Link, useLocation } from "react-router";

import Menu from "@core/component/Menu";
import Iconlogo from "@assets/icons/shield.png";
import { menuItems } from "@utils/data/data";
import { useState } from "react";

interface NavProps {
  className?: string;
  typeMenu?: "desktop" | "mobile";
  isMobileMenuOpen?: boolean;
  setIsMobileMenuOpen?: (isOpen: boolean) => void;
}

const Nav = ({ typeMenu, isMobileMenuOpen, setIsMobileMenuOpen }: NavProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(true);
  const { pathname: activePath } = useLocation();

  // Mobile menu
  if (typeMenu === 'mobile') {
    return (
      <div className={`fixed inset-0 z-50 transform transition-transform duration-300 ease-in-out ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <nav className="h-full w-full flex flex-col bg-black-70">
          <div className="flex items-center gap-1 border-b border-gray-70 p-2">
            <img src={Iconlogo} alt="Security Manager" className="h-2.5 w-2.5" />
            <h1 className="text-txt-title2 font-secondary-600">Security Manager</h1>
            <button
              onClick={() => setIsMobileMenuOpen?.(false)}
              className="p-1 rounded text-gray-500 hover:text-white-50 cursor-pointer ml-auto duration-300"
            >
              <svg
                className="w-2 h-2"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-1.5">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen?.(false)}
              className={`${
                activePath === "/"
                  ? "bg-green-60 text-green"
                  : "text-gray-70 hover:bg-gray-38 hover:text-white-50 duration-300"
              } mb-1 flex items-center gap-1 rounded-sm px-1 py-1`}
            >
              <svg
                className="min-w-2 h-2"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <rect width="7" height="9" x="3" y="3" rx="1"></rect>
                <rect width="7" height="5" x="14" y="3" rx="1"></rect>
                <rect width="7" height="9" x="14" y="12" rx="1"></rect>
                <rect width="7" height="5" x="3" y="16" rx="1"></rect>
              </svg>
              <h3 className="text-txt-title3 font-primary-600">Panel</h3>
            </Link>

            <p className="inline-block h-auto w-full p-1 pb-0.5 text-txt-description1 font-secondary-300 text-gray-70 uppercase">
              Herramientas
            </p>

            <Menu 
              isMenuOpen={true}
              menuItems={menuItems}
              setIsMenuOpen={setIsMenuOpen}
              isMobile={true}
              onNavigate={() => setIsMobileMenuOpen?.(false)}
            />
          </div>
        </nav>
      </div>
    );
  }

  // Desktop menu
  return (
    <nav className={`${isMenuOpen ? 'w-30' : 'w-7'} h-full flex flex-col bg-black-70 py-2 desktop:border-r desktop:border-gray-700`}>
      <div className="flex items-center gap-1 border-b border-gray-70 p-2">
        <img src={Iconlogo} alt="Security Manager" className="h-2.5 min-w-2.5" />
        <h1 className={`${isMenuOpen ? "text-txt-title2 font-secondary-600" : "hidden"}`}>
          Security Manager
        </h1>
      </div>
      <div className="flex flex-1 flex-col min-h-0 justify-between">
        <div className="p-1.5 flex-1 overflow-y-auto">
          <Link
            to="/"
            className={`${
              activePath === "/"
                ? "bg-green-60 text-green"
                : "text-gray-70 hover:bg-gray-38 hover:text-white-50 duration-300"
            } mb-1 flex items-center gap-1 rounded-sm px-1 py-1`}
          >
            <svg
              className={`min-w-2 h-2`}
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <rect width="7" height="9" x="3" y="3" rx="1"></rect>
              <rect width="7" height="5" x="14" y="3" rx="1"></rect>
              <rect width="7" height="9" x="14" y="12" rx="1"></rect>
              <rect width="7" height="5" x="3" y="16" rx="1"></rect>
            </svg>
            <h3 className={`${isMenuOpen ? "text-txt-title3 font-primary-600" : "hidden"}`}>Panel</h3>
          </Link>

          <p className={`${isMenuOpen ? "inline-block h-auto w-full p-1 pb-0.5 text-txt-description1 font-secondary-300 text-gray-70 uppercase" : "hidden"}`}>
            Herramientas
          </p>

          <Menu 
            isMenuOpen={isMenuOpen}
            menuItems={menuItems}
            setIsMenuOpen={setIsMenuOpen}
          />
        </div>
        
        <div className="p-1.5">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-full flex items-center gap-1 p-1.5 rounded-sm text-gray-70 hover:bg-gray-38 hover:text-white-50 duration-300 focus:outline-none cursor-pointer group"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="w-2 h-2 lucide lucide-panel-left-close size-4 shrink-0 transition-transform duration-300"
              aria-hidden="true"
            >
              <rect width="18" height="18" x="3" y="3" rx="2"></rect>
              <path d="M9 3v18"></path>
              <path d="m16 15-3-3 3-3"></path>
            </svg>
            <span className={`${isMenuOpen ? "text-txt-title4 font-secondary-300 text-gray-70 group-hover:text-white-50 cursor-pointer duration-300" : "hidden"}`}>
              Cerrar menú
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Nav;

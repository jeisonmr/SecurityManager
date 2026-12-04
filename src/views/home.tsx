import { useState } from 'react';
import Nav from '@components/Nav';
import { Outlet } from 'react-router';

const Home = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-full">
      <div className="h-full max-desktop:hidden">
        <Nav typeMenu="desktop" />
      </div>
      <div className="desktop:hidden">
        <Nav 
          typeMenu="mobile" 
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />
      </div>
      <main className="w-full relative desktop:items-start desktop:pl-2 desktop:pt-5 flex flex-col gap-2">
        <div className="flex items-center pr-2">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="desktop:hidden top-4 left-4 p-2 cursor-pointer rounded hover:bg-gray-38 text-gray-70 hover:text-white-50 duration-300"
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
              <line x1="4" x2="20" y1="12" y2="12"></line>
              <line x1="4" x2="20" y1="6" y2="6"></line>
              <line x1="4" x2="20" y1="18" y2="18"></line>
            </svg>
          </button>
          <h3 className="desktop:hidden text-txt-title2 font-primary-900 text-white-50">Security Manager</h3>
        </div>
        <div className="p-2 w-full">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default Home
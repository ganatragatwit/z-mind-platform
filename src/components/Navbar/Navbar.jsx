import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Turn as Hamburger } from 'hamburger-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close the dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <nav className="top-0 bg-[#122620] p-4 flex justify-between items-center shadow-shd">
      <div className="flex items-center gap-3">
        <img src="/zcsif_official_logo.png" alt="Z-MIND logo" className="h-14 w-auto" />
        <div className="flex flex-col text-white">
          <span className="text-lg font-bold">Z-MIND</span>
          <span className="text-xs text-cyan-200">Digital wellbeing for Zambia</span>
        </div>
      </div>

      <div className="flex items-center space-x-4 relative">
        <div className="lg:hidden block" ref={dropdownRef}>
          <Hamburger
            size={30}
            direction="right"
            color="#4FD1C5"
            toggled={isOpen}
            toggle={setIsOpen}
          />
          {isOpen && (
            <ul
              tabIndex={0}
              className="absolute top-full mt-2 -ml-32 bg-base-100 rounded-box w-44 shadow z-20"
            >
{/*               <li className="pl-3 py-1 text-base hover:bg-gray-200">
                <Link to="/about-us">About Us</Link>
              </li> */}
              <li className="pl-3 py-1 text-base hover:bg-gray-200">
                <Link to="/ai-triage">AI Triage</Link>
              </li>
              <li className="pl-3 py-1 text-base hover:bg-gray-200">
                <Link to="/self-assessment">Self-Assessment</Link>
              </li>
              <li className="pl-3 py-1 text-base hover:bg-gray-200">
                <Link to="/tele-counseling">Tele-Counseling</Link>
              </li>
              <li className="pl-3 py-1 text-base hover:bg-gray-200">
                <Link to="/youth-wellbeing">Youth Wellbeing</Link>
              </li>
              <li className="pl-3 py-1 text-base hover:bg-gray-200">
                <Link to="/family-resilience">Family Resilience</Link>
              </li>
              <li className="pl-3 py-1 text-base hover:bg-gray-200">
                <Link to="/data-observatory">Data Observatory</Link>
              </li>
            </ul>
          )}
        </div>
        <div className="lg:block hidden">
          <Link to="/about-us" className="text-white text-lg font-medium hover:text-cyan-200 p-5">
            About us
          </Link>
          <Link
            to="/book-session"
            className="text-white text-lg font-medium hover:text-cyan-200 p-5"
          >
            Find support
          </Link>

          <div className="dropdown dropdown-hover z-20">
            <div
              tabIndex={0}
              role="button"
              className="text-white text-2xl hover:underline m-1 p-3"
            >
              More
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box w-44 shadow"
            >
              <li className="-ml-3">
                <Link to="/ai-triage">AI Triage</Link>
              </li>
              <li className="-ml-3">
                <Link to="/self-assessment">Self-Assessment</Link>
              </li>
              <li className="-ml-3">
                <Link to="/tele-counseling">Tele-Counseling</Link>
              </li>
              <li className="-ml-3">
                <Link to="/youth-wellbeing">Youth Wellbeing</Link>
              </li>
              <li className="-ml-3">
                <Link to="/family-resilience">Family Resilience</Link>
              </li>
              <li className="-ml-3">
                <Link to="/data-observatory">Data Observatory</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

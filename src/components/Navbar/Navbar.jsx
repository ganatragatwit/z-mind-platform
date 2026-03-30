import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { Turn as Hamburger } from 'hamburger-react';

const Navbar = () => {
  const navigate = useNavigate();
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
      <img
        src="/zcsif_official_logo.png"
        alt="ZCSIF official logo"
        className="w-32 h-auto cursor-pointer"
        onClick={() => navigate('/')}
      />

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
          <a href="/about-us" className="text-white text-2xl hover:underline p-5">
            About us
          </a>
          <a
            href="/book-session"
            className="text-white text-2xl hover:underline p-5"
          >
            Find support
          </a>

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

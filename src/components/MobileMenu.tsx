import { NavLink } from "react-router-dom";
import { CaretDown, CaretUp } from "@phosphor-icons/react";
import { Button } from "./Button";

interface MobileMenuProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  mobileServicesOpen: boolean;
  setMobileServicesOpen: (open: boolean) => void;
  isServicesActive: boolean;
}

export const MobileMenu = ({
  mobileMenuOpen,
  setMobileMenuOpen,
  mobileServicesOpen,
  setMobileServicesOpen,
  isServicesActive,
}: MobileMenuProps) => {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 ${
          mobileMenuOpen ? "block" : "hidden"
        } z-40`}
        onClick={() => setMobileMenuOpen(false)}
      ></div>

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-neutral-dark transform transition-transform duration-300 ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        } z-50`}
      >
        <button
          className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300"
          onClick={() => setMobileMenuOpen(false)}
        >
          ×
        </button>
        <ul className="flex flex-col items-start gap-4 py-4 pt-16 px-4">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `relative overflow-hidden rounded-full px-4 py-2 before:absolute before:inset-0 before:w-0 before:bg-white before:transition-all before:duration-300 before:rounded-full before:-z-10 ${
                  isActive
                    ? "before:w-full text-black"
                    : "text-white hover:before:w-full hover:text-black"
                }`
              }
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about-us"
              className={({ isActive }) =>
                `relative overflow-hidden rounded-full px-4 py-2 before:absolute before:inset-0 before:w-0 before:bg-white before:transition-all before:duration-300 before:rounded-full before:-z-10 ${
                  isActive
                    ? "before:w-full text-black"
                    : "text-white hover:before:w-full hover:text-black"
                }`
              }
              onClick={() => setMobileMenuOpen(false)}
            >
              About Us
            </NavLink>
          </li>
          <li className="relative w-full flex flex-col items-start">
            <NavLink
              to="/services"
              onClick={(e) => {
                e.preventDefault();
                setMobileServicesOpen(!mobileServicesOpen);
              }}
              className={() =>
                `relative overflow-hidden rounded-full px-4 py-2 before:absolute before:inset-0 before:w-0 before:bg-white before:transition-all before:duration-300 before:rounded-full before:-z-10 hover:before:w-full hover:text-black flex items-center gap-1 bg-transparent border-none cursor-pointer ${
                  isServicesActive ? "before:w-full text-black" : "text-white"
                }`
              }
            >
              Services{" "}
              {mobileServicesOpen ? (
                <CaretUp size={16} />
              ) : (
                <CaretDown size={16} />
              )}
            </NavLink>
            {mobileServicesOpen && (
              <div className="bg-neutral-dark rounded-lg shadow-lg z-10 w-full max-w-[300px] mt-2">
                <NavLink
                  to="/our-services/seo"
                  className={({ isActive }) =>
                    `block px-6 py-3 ${
                      isActive ? "bg-neutral" : "text-white hover:bg-neutral"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  SEO Services
                </NavLink>
                <NavLink
                  to="/our-services/digital-marketing"
                  className={({ isActive }) =>
                    `block px-6 py-3 ${
                      isActive ? "bg-neutral" : "text-white hover:bg-neutral"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Digital Marketing Solutions
                </NavLink>
                <NavLink
                  to="/our-services/web-design"
                  className={({ isActive }) =>
                    `block px-6 py-3 ${
                      isActive ? "bg-neutral" : "text-white hover:bg-neutral"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Web Design & Development
                </NavLink>
                <NavLink
                  to="/our-services/software-services"
                  className={({ isActive }) =>
                    `block px-6 py-3 ${
                      isActive ? "bg-neutral" : "text-white hover:bg-neutral"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Software Services
                </NavLink>
                <NavLink
                  to="/our-services/paid-advertising"
                  className={({ isActive }) =>
                    `block px-6 py-3 ${
                      isActive ? "bg-neutral" : "text-white hover:bg-neutral"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Paid Digital Advertising
                </NavLink>
                <NavLink
                  to="/our-services/software-solutions"
                  className={({ isActive }) =>
                    `block px-6 py-3 ${
                      isActive ? "bg-neutral" : "text-white hover:bg-neutral"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Software Solutions
                </NavLink>
              </div>
            )}
          </li>
          <li>
            <NavLink
              to="/apply-for-course"
              className={({ isActive }) =>
                `relative overflow-hidden rounded-full px-4 py-2 before:absolute before:inset-0 before:w-0 before:bg-white before:transition-all before:duration-300 before:rounded-full before:-z-10 ${
                  isActive
                    ? "before:w-full text-black"
                    : "text-white hover:before:w-full hover:text-black"
                }`
              }
              onClick={() => setMobileMenuOpen(false)}
            >
              Apply For Course
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                `relative overflow-hidden rounded-full px-4 py-2 before:absolute before:inset-0 before:w-0 before:bg-white before:transition-all before:duration-300 before:rounded-full before:-z-10 ${
                  isActive
                    ? "before:w-full text-black"
                    : "text-white hover:before:w-full hover:text-black"
                }`
              }
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact-us"
              className={({ isActive }) =>
                `relative overflow-hidden rounded-full px-4 py-2 before:absolute before:inset-0 before:w-0 before:bg-white before:transition-all before:duration-300 before:rounded-full before:-z-10 ${
                  isActive
                    ? "before:w-full text-black"
                    : "text-white hover:before:w-full hover:text-black"
                }`
              }
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact Us
            </NavLink>
          </li>
          <li>
            <Button
              className="border border-white rounded-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get A Free Quote
            </Button>
          </li>
        </ul>
      </div>
    </>
  );
};

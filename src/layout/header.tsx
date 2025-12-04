import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  FacebookLogo,
  InstagramLogo,
  CaretDown,
  CaretUp,
} from "@phosphor-icons/react";
import { LanguageSwitcher } from "../components/LanguageSwitcher";
import { Button } from "../components/Button";
import { MobileMenu } from "../components/MobileMenu";
export const Header = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [closeTimeout, setCloseTimeout] = useState<number | null>(null);

  const isServicesActive =
    location.pathname === "/services" ||
    location.pathname.startsWith("/our-services");

  useEffect(() => {
    setServicesOpen(isServicesActive);
  }, [isServicesActive]);
  return (
    <header className="w-full shadow bg-primary ">
      <div className="container mx-auto max-w-[1290px] flex items-center justify-between py-2 px-4">
        <div className="flex items-center w-full gap-4">
          <div className="hidden md:flex items-center w-full gap-4">
            <span className="text-white hover:bg-secondary hover:text-neutral transition-all duration-300 text-4xl rounded-full border border-neutral p-2 cursor-pointer">
              <FacebookLogo size={20} />
            </span>
            <span className="text-white hover:bg-secondary hover:text-neutral transition-all duration-300 text-4xl rounded-full border border-neutral p-2 cursor-pointer">
              <InstagramLogo size={20} />
            </span>
          </div>
          <LanguageSwitcher />
        </div>
      </div>

      {/* Nav-Bar */}

      <nav className="w-full bg-neutral-dark shadow-2xl font-outfit z-40 relative">
        <div className="container mx-auto max-w-[1290px] flex gap-4 items-center justify-between py-4 px-4">
          <NavLink to="/">
            <img
              src="/img/images02.png"
              alt="Logo"
              className="w-[120px] md:w-[157px]"
            />
          </NavLink>
          <ul
            className="hidden md:flex gap-8 justify-center items-center border border-grey rounded-full px-1.5 py-1.5"
            style={{ perspective: "1000px" }}
          >
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `relative overflow-hidden rounded-full px-4 py-2 before:absolute before:inset-0 before:w-0 before:bg-white before:transition-all before:duration-300 before:rounded-full before:-z-10 ${
                    isActive
                      ? "before:w-full text-black transform scale-105 shadow-lg"
                      : "text-white hover:before:w-full hover:text-black hover:transform hover:scale-105 hover:shadow-2xl"
                  }`
                }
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
                      ? "before:w-full text-black transform scale-105 shadow-lg"
                      : "text-white hover:before:w-full hover:text-black hover:transform hover:scale-105 hover:shadow-2xl"
                  }`
                }
              >
                About Us
              </NavLink>
            </li>
            <li className="relative">
              <NavLink
                to="/services"
                onClick={() => setServicesOpen(!servicesOpen)}
                onMouseEnter={() => {
                  if (closeTimeout) clearTimeout(closeTimeout);
                  setServicesOpen(true);
                }}
                onMouseLeave={() => {
                  const timeout = setTimeout(() => setServicesOpen(false), 200);
                  setCloseTimeout(timeout);
                }}
                className={() =>
                  `relative overflow-hidden rounded-full px-4 py-1 before:absolute before:inset-0 before:w-0 before:bg-white before:transition-all before:duration-300 before:rounded-full before:-z-10 hover:before:w-full hover:text-black hover:transform hover:scale-105 hover:shadow-2xl transition-all duration-300 flex items-center gap-1 bg-transparent border-none cursor-pointer ${
                    isServicesActive
                      ? "before:w-full text-black transform scale-105 shadow-lg"
                      : "text-white"
                  }`
                }
              >
                Services{" "}
                {servicesOpen ? <CaretUp size={16} /> : <CaretDown size={16} />}
              </NavLink>
              {servicesOpen && (
                <div
                  className="absolute top-full left-0 mt-2 bg-neutral-dark rounded-lg shadow-lg z-50 min-w-[300px]"
                  onMouseEnter={() => {
                    if (closeTimeout) clearTimeout(closeTimeout);
                    setServicesOpen(true);
                  }}
                  onMouseLeave={() => {
                    const timeout = setTimeout(
                      () => setServicesOpen(false),
                      200
                    );
                    setCloseTimeout(timeout);
                  }}
                >
                  <NavLink
                    to="/our-services/seo"
                    className={({ isActive }) =>
                      `block px-6 py-3 ${
                        isActive ? "bg-neutral" : "text-white hover:bg-neutral"
                      }`
                    }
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
                      ? "before:w-full text-black transform scale-105 shadow-lg"
                      : "text-white hover:before:w-full hover:text-black hover:transform hover:scale-105 hover:shadow-2xl"
                  }`
                }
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
                      ? "before:w-full text-black transform scale-105 shadow-lg"
                      : "text-white hover:before:w-full hover:text-black hover:transform hover:scale-105 hover:shadow-2xl"
                  }`
                }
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
                      ? "before:w-full text-black transform scale-105 shadow-lg"
                      : "text-white hover:before:w-full hover:text-black hover:transform hover:scale-105 hover:shadow-2xl"
                  }`
                }
              >
                Contact Us
              </NavLink>
            </li>
          </ul>
          <Button className="hidden md:block border border-white rounded-full">
            Get A Free Quote
          </Button>
          <button
            className="md:hidden text-white text-2xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            ☰
          </button>
        </div>

        <MobileMenu
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          mobileServicesOpen={mobileServicesOpen}
          setMobileServicesOpen={setMobileServicesOpen}
          isServicesActive={isServicesActive}
        />
      </nav>
    </header>
  );
};

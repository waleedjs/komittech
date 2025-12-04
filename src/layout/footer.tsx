import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { FacebookLogo, InstagramLogo } from "@phosphor-icons/react";
export const Footer = () => {
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubscribe = () => {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    setErrorMessage("");
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setShowSuccessMessage(true);
      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 4000);
    }, 2000);
  };

  return (
    <>
      {/* cta section start */}

      <div className="w-full bg-black text-white xl:py-16 py-10">
        <div className="container flex xl:flex-row flex-col xl:gap-0 gap-5 justify-between mx-auto max-w-[1290px] text-center md:border border-grey rounded-xl">
          <div className="bg-[url('/img/overlay.jpg')] rounded-xl h-[275px] w-full bg-cover bg-fixed bg-repeat">
            <div className="flex flex-col items-center justify-center w-full h-full gap-4 md:gap-6">
              <div className="flex items-center justify-center gap-3 md:gap-4">
                <span className="text-white hover:bg-secondary hover:text-neutral transition-all duration-300 text-3xl md:text-4xl rounded-full border border-neutral p-2 cursor-pointer">
                  <FacebookLogo size={16} className="" />
                </span>
                <span className="text-white hover:bg-secondary hover:text-neutral transition-all duration-300 text-3xl md:text-4xl rounded-full border border-neutral p-2 cursor-pointer">
                  <InstagramLogo size={16} className="" />
                </span>
              </div>

              {/* Text and button - responsive sizing */}
              <div className="flex flex-col items-center justify-center gap-10 text-center">
                <h4 className="text-2xl md:text-4xl font-bold">
                  Have any project in mind?
                </h4>
                <Link to="/contact-us/">
                  <Button
                    variant="primary"
                    className="text-sm md:text-base px-4 md:px-6 py-2 md:py-3 cursor-pointer"
                  >
                    Make Inquiry
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* cta section end */}

      <footer className="w-full bg-dark text-white ">
        <div className="container flex xl:flex-row flex-col xl:gap-0 gap-5 justify-between mx-auto max-w-[1290px] text-center py-8">
          {/* Logo Section */}
          <div className="flex flex-col items-start gap-6 p-3">
            <img
              src="/img/images02.png"
              alt="Logo"
              className="w-[150px] md:w-[157px]"
            />
            <p>We are more than a digital agency</p>
            <div className="w-[20%] h-px bg-neutral"></div>
          </div>

          {/* Menu */}
          <div className="flex flex-col items-start gap-4">
            <h1 className="font-semibold text-[26px]">Menu</h1>
            <Link to="about-us/" className="text-light-gray hover:text-white">
              About Us
            </Link>
            <Link to="/services/" className="text-light-gray hover:text-white">
              Services
            </Link>
            <Link to="/blog" className="text-light-gray hover:text-white">
              Latest News
            </Link>
            <Link
              to="/contact-us/"
              className="text-light-gray hover:text-white"
            >
              Contact Us
            </Link>
          </div>

          {/* Services */}
          <div className="flex flex-col items-start gap-4 font-outfit">
            <h1 className="font-semibold text-[26px]">Our Services</h1>
            <Link
              to="/our-services/seo"
              className="text-light-gray hover:text-white"
            >
              SEO Services
            </Link>
            <Link
              to="/our-services/software-services"
              className="text-light-gray hover:text-white"
            >
              Software Services
            </Link>
            <Link
              to="/our-services/paid-digital-advertising"
              className="text-light-gray hover:text-white"
            >
              Paid Digital Advertising
            </Link>
            <Link
              to="/our-services/web-design"
              className="text-light-gray hover:text-white"
            >
              Web Design & Development
            </Link>
            <Link
              to="/our-services/digital-marketing"
              className="text-light-gray hover:text-white"
            >
              Digital Marketing Solutions
            </Link>
            <Link
              to="/our-services/software-solutions"
              className="text-light-gray hover:text-white"
            >
              Software Solutions
            </Link>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col items-start gap-4">
            <h1 className="font-semibold text-[26px]">Newsletter</h1>
            <p className="text-light-gray">Sign up to get more updates</p>

            <input
              type="email"
              placeholder="ENTER EMAIL"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white text-[#6D6D70] rounded-md px-4 py-2 w-full"
              required
            />

            {errorMessage && (
              <p className="text-red-500 mt-2">{errorMessage}</p>
            )}

            <Button
              variant="neutral"
              onClick={handleSubscribe}
              loading={isLoading}
              disabled={isLoading}
            >
              {isLoading ? "Subscribing..." : "Subscribe"}
            </Button>

            {showSuccessMessage && (
              <p className="text-neutral mt-2">Thank you for subscribing us!</p>
            )}
          </div>
        </div>

        {/* Bottom Line */}
        <div className="border-t border-grey py-5">
          <p className="text-center text-white text-[14px]">
            © {new Date().getFullYear()} Kommit Tech. All rights reserved
          </p>
        </div>
      </footer>
    </>
  );
};

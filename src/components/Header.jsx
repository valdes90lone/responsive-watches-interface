import { useEffect, useRef, useState } from "react";

function Header() {
  const [open, setIsOpen] = useState(false);
  const navLinks = useRef(null);
  const socialLinks = useRef(null);
  const handleEscape = (e) => {
    if (e.key === "Escape") {
      setIsOpen(false);
    }
  };
  useEffect(() => {
    document.addEventListener("keydown", handleEscape);
    const nav = navLinks.current;
    const social = socialLinks.current;
    const linksGroup = nav.querySelectorAll("li>a");
    const linksSocial = social.querySelectorAll("li>a");
    linksGroup.forEach(
      (link) => {
        link.addEventListener("click", () => {
          setIsOpen(false);
        });
      },
      linksSocial.forEach((link) => {
        link.addEventListener("click", () => {
          setIsOpen(false);
        });
      }),
    );
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <header className="sticky top-0 left-0 right-0 z-50 flex overflow-x-clip items-center justify-between border border-x-0 border-t-0 px-[8%] py-5 backdrop-blur-xl">
      {/* Logo */}
      <div>
        <a href="#" className="font-semibold">
          <h1>WATCHES</h1>
        </a>
      </div>

      {/* Open button */}
      <button
        className={`${open ? "hidden" : "cursor-pointer md:hidden"}`}
        aria-label="Ouvrir le menu"
        aria-expanded="false"
        aria-controls="main-navigation"
        onClick={() => setIsOpen(true)}
      >
        <i className="fa-solid fa-bars"></i>
      </button>

      {/* Navigation */}
      <nav
        id="main-navigation"
        className={`md:static md:h-auto md:w-auto md:max-w-none md:translate-x-0 md:flex-row md:bg-transparent md:p-0 md:text-inherit fixed  inset-x-0  h-80  w-full z-50 flex  flex-col items-center gap-10 bg-black py-8 text-white transition-all  duration-1000 ease-in-out ${!open ? "top-[-500%]" : "top-0"}`}
      >
        {/* Main links */}
        <ul
          className="flex flex-col gap-8 md:flex-row md:gap-10"
          ref={navLinks}
        >
          <li>
            <a href="#">HOME</a>
          </li>
          <li>
            <a href="#">ABOUT</a>
          </li>
          <li>
            <a href="#">FEATURED</a>
          </li>
          <li>
            <a href="#">NEW</a>
          </li>
        </ul>

        {/* Social links */}
        <ul className="flex gap-6" ref={socialLinks}>
          <li>
            <a href="#" aria-label="Facebook">
              <i className="fa-brands fa-facebook"></i>
            </a>
          </li>

          <li>
            <a href="#" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
          </li>

          <li>
            <a href="#" aria-label="X">
              <i className="fa-brands fa-x-twitter"></i>
            </a>
          </li>
        </ul>

        {/* Close button */}
        <button
          className="absolute right-5 top-7 cursor-pointer md:hidden"
          aria-label="Fermer le menu"
          onClick={() => setIsOpen(false)}
        >
          <i className="fa-solid fa-xmark"></i>
        </button>
      </nav>
    </header>
  );
}

export default Header;

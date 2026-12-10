
import { useEffect, useRef } from "react";

function Header() {
  const openRef = useRef(null);
  const closeRef = useRef(null);
  const nav = useRef(null);
  const navList = useRef(null);
  const navSocial = useRef(null);

  useEffect(() => {
    const openBtn = openRef.current;
    const closeBtn = closeRef.current;
    const navElement = nav.current;
    const linkContainer = navList.current;
    const socialContainer = navSocial.current;

    if (
      !openBtn ||
      !closeBtn ||
      !navElement ||
      !linkContainer ||
      !socialContainer
    ) {
      return;
    }

    const links = linkContainer.querySelectorAll("li > a");
    const socialLinks = socialContainer.querySelectorAll("li > a");

    const openMenu = () => {
      navElement.classList.remove("translate-x-full");
      document.body.style.overflow = "hidden";
      openBtn.setAttribute("aria-expanded", "true");
    };

    const closeMenu = () => {
      navElement.classList.add("translate-x-full");
      document.body.style.overflow = "";
      openBtn.setAttribute("aria-expanded", "false");
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        closeMenu();
      }
    };

    openBtn.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", closeMenu);

    links.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    socialLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", handleEscape);

    return () => {
      openBtn.removeEventListener("click", openMenu);
      closeBtn.removeEventListener("click", closeMenu);

      links.forEach((link) => {
        link.removeEventListener("click", closeMenu);
      });

      socialLinks.forEach((link) => {
        link.removeEventListener("click", closeMenu);
      });

      document.removeEventListener("keydown", handleEscape);

      document.body.style.overflow = "";
    };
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
        className="cursor-pointer md:hidden"
        ref={openRef}
        aria-label="Ouvrir le menu"
        aria-expanded="false"
        aria-controls="main-navigation"
      >
        <i className="fa-solid fa-bars"></i>
      </button>

      {/* Navigation */}
      <nav
        id="main-navigation"
        ref={nav}
        className="fixed inset-y-0 right-0 z-50 flex h-screen w-[80%] max-w-sm translate-x-full flex-col items-center gap-10 bg-black py-8 text-white transition-transform duration-300 ease-in-out md:static md:h-auto md:w-auto md:max-w-none md:translate-x-0 md:flex-row md:bg-transparent md:p-0 md:text-inherit"
      >

        {/* Main links */}
        <ul
          className="flex flex-col gap-8 md:flex-row md:gap-10"
          ref={navList}
        >
          <li><a href="#">HOME</a></li>
          <li><a href="#">ABOUT</a></li>
          <li><a href="#">FEATURED</a></li>
          <li><a href="#">NEW</a></li>
        </ul>

        {/* Social links */}
        <ul
          className="flex gap-6"
          ref={navSocial}
        >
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
          ref={closeRef}
          aria-label="Fermer le menu"
        >
          <i className="fa-solid fa-xmark"></i>
        </button>

      </nav>
    </header>
  );
}

export default Header;

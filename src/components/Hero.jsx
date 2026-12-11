import Carroussel from "./Carroussel";
import gsap from "gsap";
import { useEffect } from "react";
function Hero() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          duration: 1,
          ease: "power3.out",
        },
      });

      tl.from(".home__images", {
        opacity: 0,
        y: 520,
        delay: 0.12,
      })

        .from(
          ".home__data",
          {
            opacity: 0,
            x: -520,
          },
          "-=0.5",
        )

        .from(
          ".home__info",
          {
            opacity: 0,
            x: 520,
          },
          "-=0.5",
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen grid place-items-center grid-cols-1 lg:grid-cols-3 overflow-hidden lg:px-20 lg:justify-start gap-8  lg:flex-row section">
      <div className="flex flex-col gap-2 justify-center items-center lg:justify-start lg:items-start home__data">
        <div className="flex gap-3">
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star"></i>
          <i className="fa-solid fa-star-half-stroke"></i>
        </div>
        <p className="text-white text-center lg:text-start text-2xl lg:text-3xl font-semibold">
          Baume Custom <br />
          Timepiece Small <br />
          Second
        </p>
        <span className="flex items-center justify-center lg:items-start lg:justify-start lg:mb-20">
          $620
        </span>
        <button className="btn btn-primary btn-lg  lg:w-auto bg-transparent flex items-center justify-center rounded-md mt-6">
          <p>ADD TO CART</p>
          <i className="fa-solid fa-chevron-right text-smaller"></i>
        </button>
      </div>
      <Carroussel />
      <div className="flex flex-row lg:flex-col gap-3 justify-center w-95 lg:w-auto items-center mt-10 home__info">
        <div>
          <img
            src="/src/assets/images/watches-border.png"
            alt=""
            className=" lg:w-[45%]"
          />
        </div>
        <div>
          <p className="text-sm">
            Personalized watches are a job of quality and commitment. Each piece
            is the result of a work of co-creation of innovation and responsible
            sensitivity for users.
          </p>
          <button className="btn btn-primary bg-transparent btn-lg lg:mt-10 lg:w-[60%] border-0 hover:border transition-normal duration-500">
            LEARN MORE
          </button>
        </div>
      </div>
    </main>
  );
}

export default Hero;

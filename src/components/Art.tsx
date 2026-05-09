import { useMediaQuery } from "react-responsive";
import { goodLists, featureLists } from "../../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Art = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    const start = isMobile ? "top 20%" : "top top";

    // ── Step 1: fade out the "will-fade" items ──
    // ── Step 2: scale up the masked image (mask-size transition must be via GSAP, not CSS) ──
    // ── Step 3: fade in the masked content overlay ──
    const maskTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#art",
        start,
        end: "+=200%",          // give it more scroll distance → smoother
        scrub: 2,               // was 1.5; higher = more lag buffer = smoother
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    maskTimeline
      .to(".will-fade", {
        opacity: 0,
        stagger: 0.15,
        ease: "power2.inOut",
        duration: 1,
      })
      .to(
        ".masked-img",
        {
          // NOTE: GSAP cannot tween mask-size as a shorthand — use the longhand
          // We animate scale instead which is GPU-composited and smooth
          scale: 2.5,
          duration: 2,
          ease: "power2.inOut",
        },
        "-=0.3"
      )
      .to(
        "#masked-content",
        {
          opacity: 1,
          duration: 1,
          ease: "power1.inOut",
        },
        "-=0.5"
      );
  }, [isMobile]);

  return (
    <div id="art">
      <div className="container mx-auto h-full pt-20">
        <h2 className="will-fade">The ART</h2>

        <div className="content">
          <ul className="space-y-4 will-fade">
            {goodLists.map((feature, index) => (
              <li key={index} className="flex items-center gap-2">
                <img src="/images/check.png" alt="check" />
                <p>{feature}</p>
              </li>
            ))}
          </ul>

          <div className="cocktail-img">
            <img
              src="/images/under-img.jpg"
              alt="cocktail"
              className="abs-center masked-img size-full object-contain"
            />
          </div>

          <ul className="space-y-4 will-fade">
            {featureLists.map((feature, index) => (
              <li key={index} className="flex items-center justify-start gap-2">
                <img src="/images/check.png" alt="check" />
                <p className="md:w-fit w-60">{feature}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="masked-container">
          <h2 className="will-fade">Sip-Worthy Perfection</h2>
          <div id="masked-content">
            <h3>Made with Craft, Poured with Passion</h3>
            <p>This isn't just a drink. It's a carefully crafted moment made just for you.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Art;

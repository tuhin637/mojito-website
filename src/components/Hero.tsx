import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(ScrollTrigger, SplitText);

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    // ── Hero text: overflow hidden per-char so yPercent clip works ──
    const heroSplit = new SplitText(".title", { type: "chars,words" });
    const paragraphSplit = new SplitText(".subtitle", { type: "lines" });

    // wrap chars in overflow:hidden divs so the slide-up is masked
    heroSplit.chars.forEach((char) => {
      char.classList.add("text-gradient");
      (char as HTMLElement).style.display = "inline-block";
    });

    gsap.set(heroSplit.chars, { yPercent: 100 });
    gsap.to(heroSplit.chars, {
      yPercent: 0,
      duration: 1.4,
      ease: "expo.out",
      stagger: 0.03,
    });

    gsap.set(paragraphSplit.lines, { opacity: 0, yPercent: 60 });
    gsap.to(paragraphSplit.lines, {
      opacity: 1,
      yPercent: 0,
      duration: 1.2,
      ease: "expo.out",
      stagger: 0.08,
      delay: 0.8,
    });

    // ── Parallax leaves — use transform only (GPU composited) ──
    gsap.timeline({
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: 1.5, // smoothed scrub (was `true` = jerky)
      },
    })
      .to(".right-leaf", { y: 180, ease: "none" }, 0)
      .to(".left-leaf",  { y: -180, ease: "none" }, 0);

    // ── Video scrub: wait for metadata, then set up ScrollTrigger ──
    const video = videoRef.current;
    if (!video) return;

    const setupVideoScrub = () => {
      const duration = video.duration;
      if (!duration || isNaN(duration)) return;

      // Use onUpdate instead of animating currentTime directly —
      // avoids layout-thrashing that caused the page pin/stutter
      const startValue = isMobile ? "top 50%" : "center 60%";
      const endValue   = isMobile ? "120% top" : "bottom top";

      ScrollTrigger.create({
        trigger: "video",
        start: startValue,
        end: endValue,
        scrub: 0.5,
        pin: true,
        anticipatePin: 1,          // prevents jump when pin kicks in
        onUpdate: (self) => {
          // clamp to avoid out-of-range seeking errors
          video.currentTime = Math.min(
            duration * self.progress,
            duration - 0.01
          );
        },
      });
    };

    if (video.readyState >= 1) {
      setupVideoScrub();
    } else {
      video.addEventListener("loadedmetadata", setupVideoScrub, { once: true });
    }
  }, [isMobile]);

  return (
    <>
      <section id="hero" className="noisy">
        <h1 className="title">MOJITO</h1>
        <img src="/images/hero-left-leaf.png"  alt="left-leaf"  className="left-leaf"  />
        <img src="/images/hero-right-leaf.png" alt="right-leaf" className="right-leaf" />

        <div className="body">
          <div className="content">
            <div className="space-y-5 hidden md:block">
              <p>Cool. Crisp. Classic.</p>
              <p className="subtitle">
                Sip the Spirit <br /> of Summer
              </p>
            </div>

            <div className="view-cocktails">
              <p className="subtitle">
                Every cocktail on our menu is a blend of premium ingredients,
                creative flair, and timeless recipes - designed to delight your
                senses.
              </p>
              <a href="#cocktails">View Cocktails</a>
            </div>
          </div>
        </div>
      </section>

      <div className="video absolute inset-0">
        <video
          ref={videoRef}
          src="/videos/output.mp4"
          muted
          playsInline
          preload="auto"
        />
      </div>
    </>
  );
};

export default Hero;

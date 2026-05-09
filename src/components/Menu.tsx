'use client';

import { allCocktails } from '../../constants/index.js';
import { useRef, useState, useCallback } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Cocktail = {
  id: string | number;
  name: string;
  image: string;
  title: string;
  description: string;
};

const Menu = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isAnimating, setIsAnimating]   = useState<boolean>(false);

  const imgRef     = useRef<HTMLImageElement>(null);
  const titleRef   = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descRef    = useRef<HTMLParagraphElement>(null);

  const totalCocktails = allCocktails.length;

  // ── Entrance animation on mount (scroll-triggered, runs once) ──
  useGSAP(() => {
    ScrollTrigger.create({
      trigger: '#menu',
      start: 'top 70%',
      once: true,
      onEnter: () => {
        gsap.from('.cocktail-tabs button', {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
        });
        gsap.from('.recipe .info, .recipe .details', {
          opacity: 0,
          y: 30,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          delay: 0.2,
        });
      },
    });
  }, []);

  // ── Slide transition — runs when currentIndex changes ──
  const animateSlide = useCallback((newIndex: number) => {
    if (isAnimating) return;
    setIsAnimating(true);

    const tl = gsap.timeline({
      onComplete: () => setIsAnimating(false),
    });

    // Slide out current
    tl.to([imgRef.current, titleRef.current, headingRef.current, descRef.current], {
      opacity: 0,
      y: -20,
      duration: 0.25,
      ease: 'power2.in',
      stagger: 0.03,
    });

    // Swap state mid-animation
    tl.call(() => setCurrentIndex(newIndex));

    // Slide in new
    tl.fromTo(
      [imgRef.current, titleRef.current, headingRef.current, descRef.current],
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: 'power2.out',
        stagger: 0.04,
      }
    );
  }, [isAnimating]);

  const goToSlide = (index: number) => {
    const newIndex = (index + totalCocktails) % totalCocktails;
    if (newIndex === currentIndex) return;
    animateSlide(newIndex);
  };

  const getCocktailAt = (offset: number): Cocktail =>
    allCocktails[(currentIndex + offset + totalCocktails) % totalCocktails];

  const currentCocktail = getCocktailAt(0);
  const prevCocktail    = getCocktailAt(-1);
  const nextCocktail    = getCocktailAt(1);

  return (
    <section id="menu" aria-labelledby="menu-heading">
      <img src="/images/slider-left-leaf.png"  alt="left-leaf"  id="m-left-leaf" />
      <img src="/images/slider-right-leaf.png" alt="right-leaf" id="m-right-leaf" />

      <h2 id="menu-heading" className="sr-only">Cocktail Menu</h2>

      {/* Tab buttons */}
      <nav className="cocktail-tabs" aria-label="Cocktail Navigation">
        {allCocktails.map((cocktail: Cocktail, index: number) => (
          <button
            key={cocktail.id}
            className={index === currentIndex ? 'text-white border-white' : 'text-white/50 border-white/30'}
            onClick={() => goToSlide(index)}
            disabled={isAnimating}
          >
            {cocktail.name}
          </button>
        ))}
      </nav>

      <div className="content">
        {/* Prev / Next arrows */}
        <div className="arrows">
          <button className="text-left" onClick={() => goToSlide(currentIndex - 1)} disabled={isAnimating}>
            <span>{prevCocktail.name}</span>
            <img src="/images/right-arrow.png" alt="previous" aria-hidden="true" />
          </button>
          <button className="text-left" onClick={() => goToSlide(currentIndex + 1)} disabled={isAnimating}>
            <span>{nextCocktail.name}</span>
            <img src="/images/left-arrow.png" alt="next" aria-hidden="true" />
          </button>
        </div>

        {/* Cocktail image */}
        <div className="cocktail">
          <img ref={imgRef} src={currentCocktail.image} alt={currentCocktail.name} className="object-contain" />
        </div>

        {/* Recipe info */}
        <div className="recipe">
          <div className="info">
            <p>Recipe for:</p>
            <p ref={titleRef} id="title">{currentCocktail.name}</p>
          </div>

          <div className="details">
            <h2 ref={headingRef}>{currentCocktail.title}</h2>
            <p ref={descRef}>{currentCocktail.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { navLinks } from '../../constants/index.ts'

const Navbar = () => {
    useGSAP(() => {
        // Animate nav items in on load
        gsap.from('nav div a, nav div ul li', {
            opacity: 0,
            y: -20,
            duration: 0.8,
            ease: 'power2.out',
            stagger: 0.08,
            delay: 0.3,
        });

        const navTween = gsap.timeline({
            scrollTrigger: {
                trigger: '#hero',
                start: 'bottom 80%',
                toggleActions: 'play none none reverse',
            }
        });

        // FIX: was "backgroundFilter" — correct CSS property is "backdropFilter"
        navTween.to('nav', {
            backgroundColor: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(231,211,147,0.15)',
            duration: 0.6,
            ease: 'power2.inOut',
        });
    })

  return (
    <nav>
        <div>
            <a href="#home" className="flex items-center gap-2">
                <img src="/images/logo.png" alt="logo" />
                <p>Velvet Pour</p>
            </a>

            <ul>
                {navLinks.map((link) => (
                    <li key={link.id}>
                        <a href={`#${link.id}`}>{link.title}</a>
                    </li>
                ))}
            </ul>
        </div>
    </nav>
  )
}

export default Navbar

import { openingHours, socials  } from "../../constants"
import { useGSAP } from "@gsap/react"
import { SplitText } from "gsap/all"; 
import gsap from "gsap";

const Contact = () => {
    useGSAP(() => {
        const titleSplit = SplitText.create('#contact h2', { type: 'words' })

        const timeline = gsap.timeline({
            scrollTrigger: {
                trigger: '#contact',
                start: 'top center',
            },
            ease: "power1.inOut"
        })

        timeline
        .from(titleSplit.words, {
            opacity: 0, yPercent: 100, stagger: 0.04, duration: 1, ease: 'expo.out'
        })
        .from('#contact .info-grid > div', {
            opacity: 0, yPercent: 30, stagger: 0.1, duration: 0.8, ease: 'power2.out'
        }, '-=0.5')
        .from('#contact .divider', {
            scaleX: 0, duration: 1, ease: 'power2.inOut'
        }, '-=0.8')
        .to('#f-right-leaf', {
            y: '-50', duration: 1.2, ease: 'power1.inOut'
        }, '-=0.5')
        .to('#f-left-leaf', {
            y: '-50', duration: 1.2, ease: 'power1.inOut'
        }, '<')
    })

  return (
   <footer id="contact">
    <img src="/images/footer-right-leaf.png" alt="leaf-right" id="f-right-leaf" />
    <img src="/images/footer-left-leaf.png" alt="leaf-left" id="f-left-leaf" />

    <div className="content">
        <div className="divider" />

        <h2>Where to Find Us</h2>

        <div className="info-grid">
            <div>
                <h3>Visit Our Bar</h3>
                <p>456, Raq Blvd. #404</p>
                <p>Los Angeles, CA 90210</p>
            </div>

            <div>
                <h3>Contact Us</h3>
                <p>(555) 987-6543</p>
                <p>hello@velvetpour.com</p>
            </div>

            <div>
                <h3>Open Every Day</h3>
                {openingHours.map((time) => (
                    <p key={time.day}>
                        {time.day} : {time.time}
                    </p>
                ))}
            </div>

            <div>
                <h3>Follow Us</h3>
                <div className="flex-center gap-5 mt-2">
                     {socials.map((social) => (
                        <a key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="social-link"
                        >
                            <img src={social.icon} alt={social.name} />
                        </a>
                     ))}
                </div>
            </div>
        </div>

        <div className="divider" />

        <p className="copyright">© 2025 Velvet Pour. All rights reserved.</p>
    </div>
   </footer>
  )
}

export default Contact

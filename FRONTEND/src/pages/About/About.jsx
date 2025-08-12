import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Ourstory from "../../assets/images/Ourstory.jpg";
import TeamImage from "../../assets/Images/TeamImage.jpg";
import AboutDog2 from "../../assets/Images/AboutDog2.jpg";
import ourPromise from "../../assets/Images/ourPromise.jpg";
import './About.css';

const About = () => {
  const sectionsRef = useRef([]);

  useEffect(() => {
    sectionsRef.current.forEach((section, index) => {
      gsap.from(section, {
        opacity: 0,
        y: 60,
        duration: 1,
        delay: index * 0.2,
        ease: 'power3.out'
      });
    });
  }, []);

  return (
    <div className="about-page">

     
      <section ref={el => sectionsRef.current[0] = el} className="about-section">
        <div className="about-text">
          <h1>About Us</h1>
          <p>
            PawPromise is not just an adoption platform — it's a movement to bring compassion, care, and love to every animal in need.
            Our team works tirelessly to bridge the gap between rescued pets and loving families.
          </p>
        </div>
        <div className="about-image">
          <img src={AboutDog2} alt="About Us" />
        </div>
      </section>

      
      <section ref={el => sectionsRef.current[1] = el} className="about-section reverse">
        <div className="about-text">
          <h2>Our Mission</h2>
          <p>
            We aim to rescue, rehabilitate, and rehome pets in need. Our mission is to ensure that every animal experiences kindness and care.
            Through partnerships and dedicated volunteers, we work towards a world where every paw finds a promise.
          </p>
        </div>
        <div className="about-image">
          <img src={TeamImage} alt="Our Mission" />
        </div>
      </section>

      
      <section ref={el => sectionsRef.current[2] = el} className="about-section">
        <div className="about-text">
          <h2>Our Story</h2>
          <p>
             Founded in 2023, PawPromise began as a small, heartfelt initiative led by a handful of volunteers with a simple mission — to give forgotten animals a second chance at life. What started as occasional rescues and temporary shelters quickly evolved into a powerful movement rooted in compassion, community, and unwavering determination. 
          </p>
        </div>
        <div className="about-image">
          <img src={Ourstory} alt="Our Story" />
        </div>
      </section>

      <section ref={el => sectionsRef.current[3] = el} className="about-section reverse">
        <div className="about-text">
          <h2>Our Promise</h2>
          <p>
            Adoption isn’t just a transaction — it’s a lifelong promise. We support every adopter with care tips, training help,
            and love, ensuring that every pet finds not just a home, but a forever family.
          </p>
        </div>
        <div className="about-image">
          <img src={ourPromise} alt="Our Promise" />
        </div>
      </section>

     <section className="contact-section">
  <h2>Contact Us</h2>
  <div className="contact-grid">
    
    <div className="contact-card">
      <h4>👤 Founder</h4>
      <p>Ryan & Team</p>
    </div>

    <div className="contact-card">
      <h4>📧 Email</h4>
      <p><a href="mailto:contact@pawpromise.org">contact@pawpromise.org</a></p>
    </div>

    <div className="contact-card">
      <h4>📍 Location</h4>
      <p>Mumbai, India</p>
    </div>

    <div className="contact-card">
      <h4>📞 Phone</h4>
      <p><a href="tel:+919876543210">+91 98765 43210</a></p>
    </div>

    <div className="contact-card">
      <h4>🌐 Website</h4>
      <p><a href="https://pawpromise.org" target="_blank" rel="noreferrer">www.pawpromise.org</a></p>
    </div>

    <div className="contact-card">
      <h4>📅 Founded</h4>
      <p>January 2023</p>
    </div>

    

  </div>
</section>

    </div>
  );
};

export default About;

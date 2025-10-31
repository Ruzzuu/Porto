'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const eyeRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    const handleMouseMove = (e: MouseEvent) => {
      eyeRefs.current.forEach((eye) => {
        if (!eye) return;
        const pupil = eye.querySelector('.pupil') as HTMLElement;
        if (!pupil) return;

        const eyeRect = eye.getBoundingClientRect();
        const eyeCenterX = eyeRect.left + eyeRect.width / 2;
        const eyeCenterY = eyeRect.top + eyeRect.height / 2;

        const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);
        const distance = 4;

        pupil.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link href="/" className="logo">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">H</text>
          </svg>
        </Link>

        <div className="nav-links">
          <div className="nav-title">
            <p>Ruzzuu</p>
          </div>
          <div className="nav-menu">
            <Link href="/work">Work</Link>
            <Link href="/profile">Profile</Link>
            <Link href="/news">News</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="nav-eyes">
            <div className="eye" ref={(el) => { eyeRefs.current[0] = el; }}>
              <div className="pupil"></div>
            </div>
            <div className="eye" ref={(el) => { eyeRefs.current[1] = el; }}>
              <div className="pupil"></div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

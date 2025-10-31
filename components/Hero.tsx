'use client';

import dynamic from 'next/dynamic';

const ThreeJSViewer = dynamic(() => import('./ThreeJSViewer'), {
  loading: () => <div style={{ width: '100vw', height: '100vh', background: '#000' }} />,
  ssr: false,
});

export default function Hero() {
  return (
    <section className="hero">
      <ThreeJSViewer />
      <div className="hero-content">
        <div className="title-wrapper">
          <p className="scroll-text">Feed ↓</p>
          <div className="copyright-wrapper">
            <p className="year-text">2025</p>
            <p className="portfolio-text">Portfolio</p>
          </div>
        </div>
      </div>
    </section>
  );
}

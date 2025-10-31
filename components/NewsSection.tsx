'use client';

import Link from 'next/link';
import Image from 'next/image';

const workItems = [
  {
    id: 1,
    type: '📸 Snapshot',
    title: 'Robinhood Onboarding',
    category: 'Brand Experience Design',
    image: 'https://framerusercontent.com/images/4xuqnOJFNyS4TLFtBKYbZxwIg.png?width=1918&height=1074',
    href: 'https://www.youtube.com/watch?v=uUxChessSEY',
  },
  {
    id: 2,
    type: '📝 Case Study',
    title: 'Mixpanel Rebrand',
    category: 'Brand Design',
    image: 'https://framerusercontent.com/images/quJLLZCEfn5i5KcbnTZVbqHOBk.gif?width=2000&height=1125',
    href: 'https://www.youtube.com/watch?v=uUxChessSEY',
  },
  {
    id: 3,
    type: '📝 Case Study',
    title: 'Meta System Iconography',
    category: 'Iconography',
    image: 'https://framerusercontent.com/images/lAKIBFfvPHsEGmnKUowPxsF4.jpg?width=2401&height=1251',
    href: 'https://www.youtube.com/watch?v=h7oqtfgvT64',
  },
  {
    id: 4,
    type: '📝 Case Study',
    title: 'Dropbox Web Redesign',
    category: 'Product Design',
    image: 'https://framerusercontent.com/images/Ih7tga7TMjWgRaXDIGEekiR7c.jpg?width=3840&height=2160',
    href: 'https://www.youtube.com/watch?v=uUxChessSEY',
  },
  {
    id: 5,
    type: '📝 Case Study',
    title: 'Robinhood Learn',
    category: 'Product Design',
    image: 'https://framerusercontent.com/images/kZs0uaFt1MpbVh0q5RvJXzwnS0c.png?width=2281&height=1521',
    href: 'https://www.youtube.com/watch?v=h7oqtfgvT64',
  },
  {
    id: 6,
    type: '📸 Snapshot',
    title: 'Dropbox Brand Experiences',
    category: 'Brand Experience Design',
    image: 'https://framerusercontent.com/images/L3qswjAM55UvjZOrOMVw2NRYKU.gif?width=1080&height=1080',
    href: 'https://www.youtube.com/watch?v=uUxChessSEY',
  },
  {
    id: 7,
    type: '📝 Case Study',
    title: 'Robinhood Crypto Wallets',
    category: 'Brand Experience Design',
    image: 'https://framerusercontent.com/images/CsQUvSaKk2ztbTuDFSX1fPQv78o.jpg?width=2000&height=1125',
    href: 'https://www.youtube.com/watch?v=uUxChessSEY',
  },
  {
    id: 8,
    type: '📸 Snapshot',
    title: 'Lyft Amp',
    category: 'Brand Experience Design',
    image: 'https://framerusercontent.com/images/KHQQS3Q7Vup4l8IGxYfjDUy9WtE.png?width=2514&height=1412',
    href: 'https://www.youtube.com/watch?v=uUxChessSEY',
  },
  {
    id: 9,
    type: '📸 Snapshot',
    title: 'Robinhood Crypto Identity',
    category: 'Brand Experience Design',
    image: 'https://framerusercontent.com/images/LKGZFg3xvEXW6v9bbDOH6Btus.jpg?width=1920&height=1080',
    href: 'https://www.youtube.com/watch?v=uUxChessSEY',
  },
  {
    id: 10,
    type: '📝 Case Study',
    title: 'Lyft Pink',
    category: 'Brand Experience Design',
    image: 'https://framerusercontent.com/images/71MGM9l3Bmu2Fjk508EaAU30w.jpg?width=3840&height=2560',
    href: 'https://www.youtube.com/watch?v=uUxChessSEY',
  },
  {
    id: 11,
    type: '📸 Snapshot',
    title: 'Twitch Automod',
    category: 'Creative Direction',
    image: 'https://framerusercontent.com/images/LPPKej2NlWbZP2ZhQR80hEb1JQ.gif?width=960&height=800',
    href: 'https://www.youtube.com/watch?v=uUxChessSEY',
  },
  {
    id: 12,
    type: '📸 Snapshot',
    title: 'Reddit Iconography',
    category: 'Iconography',
    image: 'https://framerusercontent.com/images/y7dYq1tLLm690C1U1Lu44ax2vN8.png?width=2000&height=1125',
    href: 'https://www.youtube.com/watch?v=uUxChessSEY',
  },
];

export default function NewsSection() {
  return (
    <section className="news-section-home">
      <div className="news-section-container">
        <div className="section-header">
          <h2 className="section-title">Work</h2>
          <Link href="/work" className="view-all-link">View All →</Link>
        </div>
        <div className="news-grid-home">
          {workItems.map((item) => (
            <a key={item.id} href={item.href} className="work-card-link" target="_blank" rel="noopener noreferrer">
              <article className="work-card">
                <div className="work-card-info">
                  <div className="work-type">{item.type}</div>
                  <div className="work-content">
                    <h3 className="work-title">{item.title}</h3>
                    <div className="work-arrow">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 12h14m-7-7l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                  <div className="work-category">{item.category}</div>
                </div>
                <div className="work-card-media">
                  <div className="work-image-wrapper">
                    <div className="work-image">
                      <img src={item.image} alt={item.title} />
                    </div>
                  </div>
                </div>
              </article>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

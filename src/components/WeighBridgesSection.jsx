import { useState } from 'react';
import { Link } from 'react-router-dom';
import slide1 from '../assets/hero_slide1.png';
import slide2 from '../assets/hero_slide2.png';
import slide3 from '../assets/hero_slide3.png';
import heroBg from '../assets/hero_bg.png';
import wbHero from '../assets/weighbridge_hero.png';
import './WeighBridgesSection.css';

const BRIDGES = [
    {
        id: 'pit',
        image: slide1,
        tag: 'Pit Type',
        title: 'Pit Weighbridge',
        desc: 'Below-ground installation so the deck sits flush with the surface. Ideal for facilities with tight space constraints — allows turning on the deck and seamless vehicle flow.',
        bullets: ['No approach ramps needed', 'Space-efficient layout', 'High-volume throughput'],
        href: '/weigh-bridges/pit-weighbridges',
    },
    {
        id: 'pitless',
        image: slide2,
        tag: 'Above Ground',
        title: 'Pitless Weighbridge',
        desc: 'Above-ground platform with gentle approach ramps. Minimal civil work means faster deployment, reduced foundation costs, and easy future relocation.',
        bullets: ['Zero excavation required', 'Rapid site installation', 'Fully relocatable design'],
        href: '/weigh-bridges/pitless-weighbridges',
    },
    {
        id: 'surface',
        image: slide3,
        tag: 'Featured',
        title: 'Surface Mount Weighbridge',
        desc: 'Modular elevated platform ideal for flexible positioning, temporary sites, and locations requiring easy maintenance access. Highly durable yet portable.',
        bullets: ['Modular & portable', 'Quick assembly', 'Simple maintenance access'],
        href: '/weigh-bridges/surface-mount-weighbridge',
        featured: true,
    },
    {
        id: 'unmanned',
        image: heroBg,
        tag: 'Automated',
        title: 'Unmanned Weighbridge',
        desc: 'Fully automated 24/7 operation with ANPR cameras, self-service kiosk, and automated ticketing. Eliminates the need for a dedicated operator, saving on labor costs.',
        bullets: ['ANPR camera system', '24/7 unattended use', 'Auto ticket printing'],
        href: '/weigh-bridges/unmanned-weighbridge',
    },
    {
        id: 'concrete',
        image: wbHero,
        tag: 'Heavy Duty',
        title: 'Concrete Weighbridge',
        desc: 'Reinforced-concrete deck engineered for the harshest environments. Provides superior long-term durability and resistance to corrosion, with minimal upkeep costs.',
        bullets: ['RCC deck construction', 'Extreme load rating', 'Long service life'],
        href: '/weigh-bridges/concrete-bridge',
    },
];

export default function WeighBridgesSection() {
    const [activeId, setActiveId] = useState(BRIDGES[0].id);
    const activeBridge = BRIDGES.find(b => b.id === activeId);

    return (
        <section className="wbs" id="weigh-bridges" aria-label="Weigh Bridges">

            {/* ── Header ── */}
            <div className="wbs__header">
                <span className="wbs__eyebrow">Interactive Showcase</span>
                <h2 className="wbs__title">Weigh Bridges</h2>
                <div className="wbs__title-bar" aria-hidden="true" />
                <p className="wbs__subtitle">
                    Precision-engineered weighing solutions for every industrial need.
                    Explore our range below.
                </p>
            </div>

            {/* ── Showcase Layout ── */}
            <div className="wbs__showcase">

                {/* Left: Navigation List */}
                <div className="wbs__nav">
                    {BRIDGES.map((b) => {
                        const isActive = b.id === activeId;
                        return (
                            <button
                                key={b.id}
                                className={`wbs__nav-btn ${isActive ? 'wbs__nav-btn--active' : ''}`}
                                onMouseEnter={() => setActiveId(b.id)}
                                onClick={() => setActiveId(b.id)}
                                aria-pressed={isActive}
                            >
                                <span className="wbs__nav-text">{b.title}</span>
                                {b.featured && <span className="wbs__nav-badge">Featured</span>}
                                <span className="wbs__nav-arrow" aria-hidden="true">→</span>
                            </button>
                        );
                    })}
                </div>

                {/* Right: Content Display */}
                <div className="wbs__content">
                    {/* Images crossfade */}
                    <div className="wbs__images">
                        {BRIDGES.map((b) => (
                            <img
                                key={b.id}
                                src={b.image}
                                alt=""
                                className={`wbs__img ${b.id === activeId ? 'wbs__img--active' : ''}`}
                                aria-hidden="true"
                            />
                        ))}
                        <div className="wbs__img-overlay" aria-hidden="true" />
                        <span className="wbs__img-tag">{activeBridge.tag}</span>
                    </div>

                    {/* Text Details (Updates instantly on change) */}
                    <div className="wbs__details">
                        <div className="wbs__details-inner" key={activeBridge.id}>
                            <h3 className="wbs__detail-title">{activeBridge.title}</h3>
                            <p className="wbs__detail-desc">{activeBridge.desc}</p>

                            <ul className="wbs__detail-bullets">
                                {activeBridge.bullets.map((bullet, i) => (
                                    <li key={i} className="wbs__detail-bullet">
                                        <span className="wbs__detail-dot" aria-hidden="true" />
                                        {bullet}
                                    </li>
                                ))}
                            </ul>

                            <Link to={activeBridge.href} className="wbs__detail-cta">
                                View Details
                                <span className="wbs__cta-arrow" aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

import { useState, useEffect, useCallback, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import slide1 from '../assets/hero_slide1.png';
import slide2 from '../assets/hero_slide2.png';
import slide3 from '../assets/hero_slide3.png';
import './Hero.css';

/* ── Slides ── */
const SLIDES = [
    { id: 1, image: slide1 },
    { id: 2, image: slide2 },
    { id: 3, image: slide3 },
];

/* ── Stats ── */
const STATS = [
    { value: '500+', label: 'Installations Completed' },
    { value: '25+', label: 'Years of Excellence' },
    { value: '99.9%', label: 'Accuracy Guarantee' },
];

const AUTO_PLAY_INTERVAL = 4500;
const TRANSITION_DURATION = 1100;

export default function Hero() {
    const location = useLocation();
    const isHome = location.pathname === '/';

    const [activeSlide, setActiveSlide] = useState(0);
    const [leavingSlide, setLeavingSlide] = useState(null);
    const isTransitioning = useRef(false);

    /* Navigate to a specific slide */
    const goTo = useCallback((idx) => {
        if (isTransitioning.current || idx === activeSlide) return;
        isTransitioning.current = true;
        setLeavingSlide(activeSlide);
        setActiveSlide(idx);
        setTimeout(() => {
            setLeavingSlide(null);
            isTransitioning.current = false;
        }, TRANSITION_DURATION);
    }, [activeSlide]);

    /* Advance to next slide */
    const next = useCallback(() => {
        goTo((activeSlide + 1) % SLIDES.length);
    }, [activeSlide, goTo]);

    /* Auto-play — only active on the home page */
    useEffect(() => {
        if (!isHome) return;
        const timer = setInterval(next, AUTO_PLAY_INTERVAL);
        return () => clearInterval(timer);
    }, [next, isHome]);

    /* Only render on the home page */
    if (!isHome) return null;

    return (
        <header className="hero">
            {/* ── Image slider ── */}
            <div className="hero__slider" aria-hidden="true">
                {SLIDES.map((slide, i) => {
                    let cls = 'hero__slide';
                    if (i === activeSlide) cls += ' hero__slide--active';
                    if (i === leavingSlide) cls += ' hero__slide--leaving';
                    return (
                        <div
                            key={slide.id}
                            className={cls}
                            style={{ backgroundImage: `url(${slide.image})` }}
                        />
                    );
                })}
            </div>

            {/* ── Dark overlay ── */}
            <div className="hero__overlay" aria-hidden="true" />

            {/* ── Body: content + bottom stats bar ── */}
            <div className="hero__body">
                {/* Main content */}
                <div className="hero__content">
                    <span className="hero__badge">Industry Leader in Weighing Solutions</span>
                    <h1 className="hero__title">
                        Precision Weighing<br />
                        Solutions for Modern<br />
                        Industry
                    </h1>
                    <p className="hero__tagline">The Weight of Excellence</p>
                    <p className="hero__description">
                        Leading manufacturer of industrial weigh bridges and weighing solutions.
                        Trusted by industries worldwide for accuracy, reliability, and innovation.
                    </p>
                    <div className="hero__actions">
                        <a href="#enquire" className="btn btn--primary">
                            Enquire Now
                            <span className="btn__arrow" aria-hidden="true">→</span>
                        </a>
                        <a href="#contact" className="btn btn--secondary">Contact Us</a>
                    </div>
                </div>

                {/* Bottom bar: stats + slide dots */}
                <div className="hero__bottom">
                    <div className="hero__stats">
                        {STATS.map((stat, i) => (
                            <div key={stat.label} className="hero__stat">
                                {i !== 0 && <div className="hero__stat-divider" aria-hidden="true" />}
                                <div className="hero__stat-inner">
                                    {i !== 0 && <span className="hero__stat-check" aria-hidden="true">✓</span>}
                                    <div>
                                        <span className="hero__stat-value">{stat.value}</span>
                                        <span className="hero__stat-label">{stat.label}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="hero__dots" role="tablist" aria-label="Slide navigation">
                        {SLIDES.map((slide, i) => (
                            <button
                                key={slide.id}
                                role="tab"
                                aria-selected={i === activeSlide}
                                aria-label={`Go to slide ${i + 1}`}
                                className={`hero__dot${i === activeSlide ? ' hero__dot--active' : ''}`}
                                onClick={() => goTo(i)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </header>
    );
}

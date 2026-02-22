import { Link } from 'react-router-dom';
import slide1 from '../assets/hero_slide1.png';
import slide3 from '../assets/hero_slide3.png';
import './OurExpertise.css';

export default function OurExpertise() {
    return (
        <section className="expertise" id="expertise" aria-label="Our Expertise">

            <div className="expertise__header">
                <span className="expertise__eyebrow">What We Do</span>
                <h2 className="expertise__title">Our Expertise</h2>
                <div className="expertise__bar" aria-hidden="true" />
                <p className="expertise__subtitle">
                    Two powerful product lines. One commitment to precision.
                </p>
            </div>

            <div className="expertise__grid">

                {/* Card 1 — Weigh Bridges */}
                <div className="expertise__card" id="expertise-weighbridges">
                    <img
                        src={slide1}
                        alt="Weigh Bridges"
                        className="expertise__card-img"
                        loading="lazy"
                    />
                    <div className="expertise__card-overlay" aria-hidden="true" />

                    <div className="expertise__card-content">
                        <span className="expertise__card-tag">Category 01</span>
                        <h3 className="expertise__card-title">Weigh Bridges</h3>
                        <p className="expertise__card-desc">
                            From pit-type to fully automated unmanned systems — our weigh bridges are
                            engineered for maximum throughput, minimal downtime, and absolute precision.
                        </p>
                        <ul className="expertise__card-bullets">
                            <li>Pit, Pitless &amp; Surface Mount</li>
                            <li>Unmanned &amp; Automated Systems</li>
                            <li>Concrete Heavy-Duty Decks</li>
                        </ul>
                        <Link to="/weigh-bridges/pit-weighbridges" className="expertise__card-cta">
                            Explore Range
                            <span className="expertise__card-arrow" aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>

                {/* Card 2 — Industrial Works */}
                <div className="expertise__card expertise__card--alt" id="expertise-industrial">
                    <img
                        src={slide3}
                        alt="Industrial Works"
                        className="expertise__card-img"
                        loading="lazy"
                    />
                    <div className="expertise__card-overlay" aria-hidden="true" />

                    <div className="expertise__card-content">
                        <span className="expertise__card-tag">Category 02</span>
                        <h3 className="expertise__card-title">Industrial Works</h3>
                        <p className="expertise__card-desc">
                            Specialised fabrication, civil construction, and installation services
                            designed to keep your industrial operations running at peak efficiency.
                        </p>
                        <ul className="expertise__card-bullets">
                            <li>Custom Steel Fabrication</li>
                            <li>Civil &amp; Foundation Works</li>
                            <li>On-site Installation &amp; Service</li>
                        </ul>
                        <Link to="#industrial-works" className="expertise__card-cta expertise__card-cta--alt">
                            Explore Range
                            <span className="expertise__card-arrow" aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>

            </div>
        </section>
    );
}

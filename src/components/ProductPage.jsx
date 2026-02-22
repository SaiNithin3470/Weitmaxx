import { useState } from 'react';
import { Link } from 'react-router-dom';
import defaultHero from '../assets/weighbridge_hero.png';
import './ProductPage.css';

/* ── SVG circle-check icon ── */
const CheckIcon = () => (
    <svg className="wb-feature__svg" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="9" stroke="#e31b23" strokeWidth="1.8" />
        <path d="M6 10.5l2.8 2.8 5.2-5.6" stroke="#e31b23" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

/* ── Phone SVG for float button ── */
const PhoneIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.62A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
);

export default function ProductPage({
    title,
    subtitle,
    description,
    features,
    specs,
    applications,
    images,
    category = 'Weigh Bridges',
    categoryHref = '/weigh-bridges',
}) {
    /* Gallery: use provided images or fall back to default hero */
    const gallery = images && images.length > 0
        ? images
        : [defaultHero, defaultHero, defaultHero, defaultHero];

    const [activeImg, setActiveImg] = useState(gallery[0]);

    return (
        <div className="pp-page">

            {/* ── Breadcrumb bar ── */}
            <div className="pp-breadcrumb">
                <span className="pp-breadcrumb__label">You are here:</span>
                <Link to="/" className="pp-breadcrumb__link">Home</Link>
                <span className="pp-breadcrumb__sep">›</span>
                <Link to={categoryHref} className="pp-breadcrumb__link">{category}</Link>
                <span className="pp-breadcrumb__sep">›</span>
                <span className="pp-breadcrumb__current">{title}</span>
            </div>

            {/* ── Two-column top ── */}
            <div className="pp-top">

                {/* Left — Image gallery */}
                <div className="pp-gallery">
                    <div className="pp-gallery__main">
                        <img src={activeImg} alt={title} />
                    </div>
                    <div className="pp-gallery__thumbs">
                        {gallery.map((img, i) => (
                            <button
                                key={i}
                                className={`pp-gallery__thumb${activeImg === img ? ' pp-gallery__thumb--active' : ''}`}
                                onClick={() => setActiveImg(img)}
                                aria-label={`View image ${i + 1}`}
                            >
                                <img src={img} alt={`${title} view ${i + 1}`} />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right — Product info */}
                <div className="pp-info">
                    <h1 className="pp-info__title">{title}</h1>
                    <p className="pp-info__subtitle">{subtitle}</p>
                    <div className="pp-info__divider" />
                    <p className="pp-info__description">{description}</p>
                    <div className="pp-info__actions">
                        <a href="#enquire" className="pp-btn pp-btn--primary">Enquire Now →</a>
                        <a href="#contact" className="pp-btn pp-btn--secondary">Contact Us</a>
                    </div>
                </div>
            </div>

            {/* ── Lower content sections ── */}
            <div className="pp-lower">

                {/* Key Features */}
                {features && features.length > 0 && (
                    <div className="pp-section">
                        <div className="pp-tag">Key Features</div>
                        <ul className="pp-features">
                            {features.map((f, i) => (
                                <li key={i} className="pp-feature">
                                    <CheckIcon />
                                    <span>{f}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Specifications */}
                {specs && specs.length > 0 && (
                    <div className="pp-section">
                        <div className="pp-tag">Specifications</div>
                        <div className="pp-specs">
                            <table className="pp-specs__table">
                                <thead>
                                    <tr>
                                        <th>Parameter</th>
                                        <th>Value</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {specs.map((s, i) => (
                                        <tr key={i}>
                                            <td className="pp-specs__param">{s.param}</td>
                                            <td className="pp-specs__value">{s.value}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Applications */}
                {applications && applications.length > 0 && (
                    <div className="pp-section">
                        <div className="pp-tag">Applications</div>
                        <div className="pp-apps">
                            {applications.map((app, i) => (
                                <div key={i} className="pp-app-card">
                                    <span className="pp-app-card__icon" aria-hidden="true">{app.icon}</span>
                                    <span className="pp-app-card__label">{app.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Bottom CTA band */}
                <div className="pp-cta">
                    <div className="pp-cta__text">
                        <h2>Interested in {title}?</h2>
                        <p>Contact our experts for a customised quote and on-site consultation.</p>
                    </div>
                    <div className="pp-cta__actions">
                        <a href="#enquire" className="pp-btn pp-btn--primary">Enquire Now →</a>
                        <a href="#contact" className="pp-btn pp-btn--secondary">Contact Us</a>
                    </div>
                </div>
            </div>

            {/* ── Floating CTAs ── */}
            <a href="#enquire" className="pp-float-enquire" aria-label="Enquire now">
                <span className="pp-float-enquire__text">Enquire now</span>
                <span className="pp-float-enquire__arrow" aria-hidden="true">»</span>
            </a>
            <a href="tel:xxxx-xxxxx" className="pp-float-call" aria-label="Call us">
                <PhoneIcon />
            </a>

        </div>
    );
}

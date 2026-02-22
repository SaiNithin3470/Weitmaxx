import { Link } from 'react-router-dom';
import slide1 from '../assets/hero_slide1.png';
import heroBg from '../assets/hero_bg.png';
import wbHero from '../assets/weighbridge_hero.png';
import './FeaturedProducts.css';

const FEATURED = [
    {
        id: 'pit',
        image: slide1,
        tag: 'Most Popular',
        label: '01',
        title: 'Pit Weighbridge',
        tagline: 'Flush-surface installation. Zero ramps. Maximum flow.',
        href: '/weigh-bridges/pit-weighbridges',
    },
    {
        id: 'unmanned',
        image: heroBg,
        tag: 'Innovation Pick',
        label: '02',
        title: 'Unmanned Weighbridge',
        tagline: '24/7 autonomous operation with ANPR &amp; automated ticketing.',
        href: '/weigh-bridges/unmanned-weighbridge',
    },
    {
        id: 'concrete',
        image: wbHero,
        tag: 'Heavy Duty',
        label: '03',
        title: 'Concrete Weighbridge',
        tagline: 'RCC deck built for the harshest environments on earth.',
        href: '/weigh-bridges/concrete-bridge',
    },
];

export default function FeaturedProducts() {
    return (
        <section className="fp" id="featured-products" aria-label="Featured Products">

            <div className="fp__header">
                <span className="fp__eyebrow">Hand-Picked</span>
                <h2 className="fp__title">Featured Products</h2>
                <div className="fp__bar" aria-hidden="true" />
                <p className="fp__subtitle">
                    A curated selection of our most trusted, most innovative,
                    and highest-performing weighbridge solutions.
                </p>
            </div>

            <div className="fp__grid">
                {FEATURED.map((p) => (
                    <article key={p.id} className="fp__card" id={`fp-card-${p.id}`}>
                        {/* Image */}
                        <div className="fp__img-wrap">
                            <img src={p.image} alt={p.title} className="fp__img" loading="lazy" />
                            <div className="fp__img-overlay" aria-hidden="true" />
                            <span className="fp__tag">{p.tag}</span>
                        </div>

                        {/* Body */}
                        <div className="fp__body">
                            <span className="fp__label">{p.label}</span>
                            <h3 className="fp__card-title">{p.title}</h3>
                            <p
                                className="fp__card-tagline"
                                dangerouslySetInnerHTML={{ __html: p.tagline }}
                            />
                            <Link
                                to={p.href}
                                className="fp__cta"
                                aria-label={`View details for ${p.title}`}
                            >
                                View Details
                                <span className="fp__cta-arrow" aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </article>
                ))}
            </div>

        </section>
    );
}

import './TrustSection.css';

const STATS = [
    { value: '500+', label: 'Installations Completed' },
    { value: '25+', label: 'Years of Experience' },
    { value: '99.9%', label: 'Weighing Accuracy' },
    { value: '50+', label: 'Cities Served' },
];

/* SVG icons — thin stroke, 28×28 viewport */
const IconPrecision = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#e31b23" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="14" y1="3" x2="14" y2="7" />
        <line x1="6" y1="10" x2="22" y2="10" />
        <path d="M8 10 C8 16 4 20 4 20 H10 C10 20 10 16 14 16 C18 16 18 20 18 20 H24 C24 20 20 16 20 10" />
        <line x1="4" y1="20" x2="24" y2="20" />
        <line x1="14" y1="7" x2="10" y2="10" />
        <line x1="14" y1="7" x2="18" y2="10" />
    </svg>
);

const IconSupport = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#e31b23" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="14" cy="14" r="10" />
        <circle cx="14" cy="14" r="3.5" />
        <line x1="14" y1="4" x2="14" y2="10.5" />
        <line x1="14" y1="17.5" x2="14" y2="24" />
        <line x1="4" y1="14" x2="10.5" y2="14" />
        <line x1="17.5" y1="14" x2="24" y2="14" />
    </svg>
);

const IconCustom = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#e31b23" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="14" cy="14" r="3" />
        <path d="M14 4 L15.5 8.5 L20 7 L18.5 11.5 L23 13 L19 15.5 L21 20 L16.5 18.5 L15 23 L13 19 L8.5 21 L9.5 16.5 L5 15 L9 12.5 L7 8 L11.5 9.5 Z" />
    </svg>
);

const IconTech = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#e31b23" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="14" y1="14" x2="14" y2="24" />
        <circle cx="14" cy="14" r="2" fill="#e31b23" stroke="none" />
        <path d="M8 20 Q4 14 8 8" />
        <path d="M20 20 Q24 14 20 8" />
        <path d="M10.5 17.5 Q7.5 14 10.5 10.5" />
        <path d="M17.5 17.5 Q20.5 14 17.5 10.5" />
    </svg>
);

const REASONS = [
    {
        id: 'precision',
        Icon: IconPrecision,
        title: 'Certified Precision',
        desc: 'Every system is calibrated per OIML & BIS standards, ensuring legally-traceable accuracy on every single reading.',
    },
    {
        id: 'support',
        Icon: IconSupport,
        title: 'Pan-India Support',
        desc: 'Dedicated service engineers available across the country. Fast response, expert diagnostics, and genuine spare parts.',
    },
    {
        id: 'custom',
        Icon: IconCustom,
        title: 'Custom Built',
        desc: 'No two industries are the same. We design and manufacture to your exact site specifications, load requirements, and software needs.',
    },
    {
        id: 'tech',
        Icon: IconTech,
        title: 'Smart Technology',
        desc: 'From ANPR camera integration to cloud-based reporting dashboards — your weigh bridge works as hard as you do.',
    },
];

export default function TrustSection() {
    return (
        <section className="trust" id="why-weitmaxx" aria-label="Why Choose Weitmaxx">

            {/* ── Stats Bar ── */}
            <div className="trust__stats-bar">
                {STATS.map((s, i) => (
                    <div key={i} className="trust__stat">
                        <span className="trust__stat-value">{s.value}</span>
                        <span className="trust__stat-label">{s.label}</span>
                    </div>
                ))}
            </div>

            {/* ── Why Us ── */}
            <div className="trust__body">

                <div className="trust__left">
                    <span className="trust__eyebrow">Why Choose Us</span>
                    <h2 className="trust__title">
                        Built on Precision.<br />
                        Trusted by Industry.
                    </h2>
                    <div className="trust__bar" aria-hidden="true" />
                    <p className="trust__desc">
                        WEITMAXX has been the backbone of industrial weighing operations
                        across manufacturing, logistics, mining, and construction for over
                        two decades. Our reputation is built on one thing: getting the
                        weight right, every time.
                    </p>
                    <a href="#contact" className="trust__cta">
                        Get a Free Consultation
                        <span className="trust__cta-arrow" aria-hidden="true">→</span>
                    </a>
                </div>

                <div className="trust__right">
                    {REASONS.map((r) => (
                        <div key={r.id} className="trust__reason" id={`trust-reason-${r.id}`}>
                            <span className="trust__reason-icon">
                                <r.Icon />
                            </span>
                            <div>
                                <h3 className="trust__reason-title">{r.title}</h3>
                                <p className="trust__reason-desc">{r.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

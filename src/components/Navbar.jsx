import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

/* ── Weighbridge dropdown items ── */
const WEIGHBRIDGE_ITEMS = [
    { label: 'Pit Weighbridges', href: '/weigh-bridges/pit-weighbridges' },
    { label: 'Pitless Weighbridges', href: '/weigh-bridges/pitless-weighbridges' },
    { label: 'Surface Mount Weighbridge', href: '/weigh-bridges/surface-mount-weighbridge' },
    { label: 'Unmanned Weighbridge', href: '/weigh-bridges/unmanned-weighbridge' },
    { label: 'Concrete Bridge', href: '/weigh-bridges/concrete-bridge' },
];

/* ── Industrial Works dropdown items ── */
const INDUSTRIAL_ITEMS = [
    { label: 'Batching Machine', href: '/industrial-works/batching-machine' },
    { label: 'Rail Scale', href: '/industrial-works/rail-scale' },
    { label: 'Hopper Scale', href: '/industrial-works/hopper-scale' },
    { label: 'Floor Scale', href: '/industrial-works/floor-scale' },
    { label: 'Crane Scale', href: '/industrial-works/crane-scale' },
];

/* ── Main nav links ── */
const NAV_LINKS = [
    { label: 'Industrial Works', href: null, dropdown: true, key: 'iw' },
    { label: 'Weigh Bridges', href: null, dropdown: true, key: 'wb' },
    { label: 'About', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact Us', href: '#contact' },
];

export default function Navbar() {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [wbOpen, setWbOpen] = useState(false); // mobile WB accordion
    const [iwOpen, setIwOpen] = useState(false); // mobile IW accordion

    /* Close mobile menu on route change */
    useEffect(() => {
        setMenuOpen(false);
        setWbOpen(false);
        setIwOpen(false);
    }, [location.pathname]);

    /* Helper to get items for a dropdown key */
    function getItems(key) {
        return key === 'wb' ? WEIGHBRIDGE_ITEMS : INDUSTRIAL_ITEMS;
    }

    /* Helper to get/set mobile accordion state */
    function isMobileOpen(key) {
        return key === 'wb' ? wbOpen : iwOpen;
    }

    function toggleMobile(key) {
        if (key === 'wb') setWbOpen((p) => !p);
        else setIwOpen((p) => !p);
    }

    return (
        <nav className="navbar" role="navigation" aria-label="Main navigation">
            {/* ── Logo ── */}
            <Link to="/" className="navbar__logo" aria-label="Weitmaxx Home">
                WEIT<span>MAXX</span>
            </Link>

            {/* ── Desktop links ── */}
            <ul className="navbar__links" role="list">
                {NAV_LINKS.map((link) =>
                    link.dropdown ? (
                        <li key={link.key} className="navbar__item navbar__item--has-dropdown">
                            <button className="navbar__dropdown-trigger" aria-haspopup="true">
                                {link.label}
                                <span className="navbar__dropdown-arrow" aria-hidden="true">▾</span>
                            </button>
                            <div className="navbar__dropdown" role="menu">
                                <div className="navbar__dropdown-arrow-up" aria-hidden="true" />
                                {getItems(link.key).map((item) => (
                                    <Link
                                        key={item.label}
                                        to={item.href}
                                        className="navbar__dropdown-item"
                                        role="menuitem"
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </div>
                        </li>
                    ) : (
                        <li key={link.label} className="navbar__item">
                            <a href={link.href} className="navbar__link">{link.label}</a>
                        </li>
                    )
                )}
            </ul>

            {/* ── Hamburger (mobile) ── */}
            <button
                className={`navbar__hamburger${menuOpen ? ' navbar__hamburger--open' : ''}`}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((p) => !p)}
            >
                <span />
                <span />
                <span />
            </button>

            {/* ── Mobile menu panel ── */}
            <div
                className={`navbar__mobile${menuOpen ? ' navbar__mobile--open' : ''}`}
                aria-hidden={!menuOpen}
            >
                {NAV_LINKS.map((link) =>
                    link.dropdown ? (
                        <div key={link.key} className="navbar__mobile-group">
                            <button
                                className={`navbar__mobile-trigger${isMobileOpen(link.key) ? ' navbar__mobile-trigger--open' : ''}`}
                                onClick={() => toggleMobile(link.key)}
                                aria-expanded={isMobileOpen(link.key)}
                            >
                                {link.label}
                                <span className="navbar__mobile-arrow" aria-hidden="true">›</span>
                            </button>
                            <div className={`navbar__mobile-sub${isMobileOpen(link.key) ? ' navbar__mobile-sub--open' : ''}`}>
                                {getItems(link.key).map((item) => (
                                    <Link
                                        key={item.label}
                                        to={item.href}
                                        className="navbar__mobile-subitem"
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <a key={link.label} href={link.href} className="navbar__mobile-link">
                            {link.label}
                        </a>
                    )
                )}
            </div>
        </nav>
    );
}

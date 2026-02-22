/**
 * Header — thin wrapper that composes the three sub-components.
 *
 * To debug or edit each part independently, open its own file:
 *   • TopBar  →  TopBar.jsx  /  TopBar.css
 *   • Navbar  →  Navbar.jsx  /  Navbar.css
 *   • Hero    →  Hero.jsx    /  Hero.css
 */
import TopBar from './TopBar';
import Navbar from './Navbar';
import Hero from './Hero';

export default function Header() {
    return (
        <>
            <TopBar />
            <Navbar />
            <Hero />
        </>
    );
}

/**
 * The SynthU title and navigation tabs.
 * @module header
 */
import { Link, NavLink } from "react-router";

export function Header (){
    return <header>
        <Link to="/">
        <span className="site-title">SynthU</span>
        </Link>
        <nav>
            <NavLink to="/" end>Welcome</NavLink>
            <NavLink to="/synth">SynthDude</NavLink>
            <NavLink to="/courses">Learn</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/profile">Profile</NavLink>
        </nav>
    </header>
}
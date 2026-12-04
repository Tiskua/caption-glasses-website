import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { NavLink } from "react-router";
import logo from "../../assets/logo.png";
import styles from "./Navbar.module.css";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Project", path: "/Project" },
    { name: "Team", path: "/Team" },
    { name: "Events", path: "/Events" },
  ];

  return (
    <nav className={styles.navbar}>
      <NavLink to="/" onClick={() => setMenuOpen(false)}>
        <img
          src={logo}
          className={`${styles.logo} ${menuOpen ? styles.logo_active : ""}`}
          alt="Caption Glasses"
        />
      </NavLink>

      <button
        className={`${styles.menu_toggle} ${
          menuOpen ? styles.menu_active : ""
        }`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="navbar-links"
      >
        <span />
        <span />
        <span />
      </button>
      <div
        id="navbar-links"
        className={`${styles.links} ${menuOpen ? styles.open : ""}`}
      >
        {links.map((link) => (
          <NavLink
            key={link.path}
            className={styles.nav_item}
            to={link.path}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </NavLink>
        ))}

        <a
          href="https://github.com/ComputerScienceHouse/caption-glasses"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.github_button} ${styles.mobile_github}`}
        >
          <FaGithub />
          <span>GitHub</span>
          <FiArrowUpRight />
        </a>
      </div>

      <div className={styles.desktop_github}>
        <a
          href="https://github.com/ComputerScienceHouse/caption-glasses"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.github_button}
        >
          <FaGithub />
          <span>GitHub</span>
          <FiArrowUpRight />
        </a>
      </div>
    </nav>
  );
}

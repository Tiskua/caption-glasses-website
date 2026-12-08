import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { NavLink } from "react-router";

import logo from "../../assets/logo.png";
import AccentBars from "../AccentBars/AccentBars";
import styles from "./Footer.module.css";

export default function Footer() {
  const links = [
    { name: "Home", path: "/" },
    { name: "The Project", path: "/Project" },
    { name: "Our Team", path: "/Team" },
    { name: "Events", path: "/Events" },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerGrid}>
          {/* Project identity */}
          <div className={styles.brand}>
            <NavLink to="/">
              <img src={logo} className={styles.logo} alt="Caption Glasses" />
            </NavLink>

            <p>
              Making everyday conversations more accessible through technology.
            </p>

            <a
              href="https://github.com/ComputerScienceHouse/caption-glasses"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.githubButton}
            >
              <FaGithub />
              GitHub
              <FiArrowUpRight />
            </a>
          </div>

          {/* Navigation */}
          <div className={styles.column}>
            <h3 className={styles.label}>
              <span>///</span> EXPLORE
            </h3>

            {links.map((link) => (
              <NavLink key={link.path} to={link.path}>
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Organization */}
          <div className={styles.column}>
            <h3 className={styles.label}>
              <span>///</span> BUILT AT
            </h3>

            <strong>Computer Science House</strong>
            <p>Rochester Institute of Technology</p>

            <a
              href="https://www.csh.rit.edu/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.externalLink}
            >
              Visit CSH <FiArrowUpRight />
            </a>

            <AccentBars count={5} />
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Caption Glasses</span>

          <span>Designed & built by students in Rochester, NY.</span>
        </div>
      </div>
    </footer>
  );
}

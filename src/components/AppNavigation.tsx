import { useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { modules } from "../routes/modules";



export function AppNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    if (!menuOpen) return;
    setMenuOpen(false);
    menuButton.current?.focus();
  }

  return <>
    <header className="welding-header">
      <p className="welding-header__title">
        Расчеты сварочных процессов и оборудования
      </p>
      <button
        type="button"
        className="welding-menu-toggle"
        ref={menuButton}
        aria-expanded={menuOpen}
        aria-controls="welding-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Меню
      </button>
    </header>
    <nav
      id="welding-nav"
      className="welding-nav"
      data-open={menuOpen}
      aria-label="Модули расчёта"
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
      {modules.map((module) => (
        <NavLink
          key={module.path}
          to={module.path}
          end
          aria-label={module.label}
          onClick={closeMenu}
        >
          <span
            className="welding-nav__icon"
            data-icon={module.icon}
            aria-hidden="true"
          />
          <span className="welding-nav__label">{module.label}</span>
        </NavLink>
      ))}
    </nav>
  </>

}


import { NavLink } from "react-router";
export function Navbar() {
  return (
    <header className="w-full bg-surface shadow-sm px-8 text-text-muted">
      <div className="container flex flex-col md:flex-row items-center justify-between py-5 mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center">
          <NavLink to="/" className="flex items-center mb-5 md:mb-0">
            {" "}
            <span className="text-xl font-black text-primary select-none">
              REST<span className="text-indigo-600">Explorer</span>
            </span>{" "}
          </NavLink>
          <nav className="flex flex-wrap items-center ml-0 md:ml-8 md:border-l md:border-border md:pl-8">
            <NavLink
              to="/"
              className="mr-5 font-medium text-text-muted hover:text-primary"
            >
              Home
            </NavLink>
            <NavLink
              to="/countries"
              className="mr-5 font-medium text-text-muted hover:text-primary"
            >
              Countries
            </NavLink>
            <NavLink
              to="/about"
              className="mr-5 font-medium text-text-muted hover:text-primary"
            >
              About
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}

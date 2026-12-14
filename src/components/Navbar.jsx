import { useApp } from "../context/AppContext";
import HashLink from "./HashLink";

const LINKS = [
  { route: "home", label: "Home" },
  { route: "women", label: "Women" },
  { route: "men", label: "Men" },
  { route: "kids", label: "Kids" },
  { route: "new", label: "New Arrivals" },
  { route: "sale", label: "Sale", extra: " sale-link" }
];

export default function Navbar() {
  const { route, navOpen, user, logout } = useApp();

  const linkClass = (name, extra = "") =>
    "nav-link" + extra + (route.name === name ? " active" : "");

  return (
    <nav className={"main-nav" + (navOpen ? " open" : "")} id="mainNav">

      {LINKS.map(link => (
        <HashLink
          key={link.route}
          href={"#/" + link.route}
          className={linkClass(link.route, link.extra)}
        >
          {link.label}
        </HashLink>
      ))}

      <div className="nav-auth">

        <div className="auth-guest" id="authGuest" hidden={!!user}>
          <HashLink href="#/login" className={linkClass("login")}>Login</HashLink>
          <HashLink href="#/signup" className={linkClass("signup", " nav-signup")}>Sign Up</HashLink>
        </div>

        <div className="auth-user" id="authUser" hidden={!user}>
          <span className="nav-greeting" id="navGreeting">
            {user ? "Hi, " + user.name.split(" ")[0] + " ♡" : ""}
          </span>
          <button type="button" className="nav-link nav-logout" id="logoutBtn" onClick={logout}>
            Logout
          </button>
        </div>

      </div>

    </nav>
  );
}

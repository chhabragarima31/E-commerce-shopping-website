import { useApp } from "../context/AppContext";

// Anchor for hash routes. Placeholder links (href="#") do nothing, and clicking
// a link to the page you are already on refreshes it (and closes the mobile menu).
export default function HashLink({ href, onClick, children, ...rest }) {
  const { refreshRoute } = useApp();

  const handleClick = event => {
    if (href === "#") {
      event.preventDefault();
      return;
    }

    if (href.startsWith("#/") && href === window.location.hash) {
      event.preventDefault();
      refreshRoute();
    }

    if (onClick) onClick(event);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

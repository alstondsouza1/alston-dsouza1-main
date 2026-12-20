export const primaryNavigation = [
  { label: "Home", href: "/#home", route: "/" },
  { label: "Engineering", href: "/projects", route: "/projects" },
  { label: "Operations", href: "/operations", route: "/operations" },
  { label: "Experience", href: "/experience", route: "/experience" },
  { label: "About", href: "/about", route: "/about" },
  { label: "Resumes", href: "/resumes", route: "/resumes" },
  { label: "Contact", href: "/contact", route: "/contact" },
];

export function isNavigationItemCurrent(pathname, item) {
  return (
    pathname === item.route ||
    ((item.route === "/projects" || item.route === "/operations") &&
      pathname.startsWith(`${item.route}/`))
  );
}

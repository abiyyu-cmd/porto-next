"use client";

import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";

const links = [
  {
    name: "home",
    path: "/",
  },
  {
    name: "about",
    path: "/about",
  },
  {
    name: "skills",
    path: "/skills",
  },
  {
    name: "projects",
    path: "/projects",
  },
  {
    name: "contact",
    path: "/contact",
  },
];

const NavLinks = ({ containerStyles }) => {
  const pathname = usePathname();
  return (
    <ul className={containerStyles}>
      {links.map((link, index) => {
        const isActive = pathname === link.path;
        const charLength = link.name.length;
        const lineWidth = charLength > 5 ? "after:w-[120%]" : "after:w-[90%]";
        return (
          <Link
            href={link.path}
            key={index}
            className={`relative text-lg uppercase text-white ${isActive && `after:content-[''] after:block after:absolute after:top-1/2 after:left-0 ${lineWidth} after:h-1 after:bg-accent after:translate-y-1/2 after:z-0`}`}
          >
            {link.name}
          </Link>
        );
      })}
    </ul>
  );
};

export default NavLinks;

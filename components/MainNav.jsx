import React from "react";
import NavLinks from "./NavLinks";
import Logo from "./Logo";
import { MdFileDownload } from "react-icons/md";

const MainNav = () => {
  return (
    <nav className="w-full pt-14">
      <div className="flex flex-col h-full items-center justify-between">
        <Logo />
        <NavLinks containerStyles="flex flex-col gap-6" />
        <button className="btn btn-lg btn-tertiary mb-6">
          <div className="flex items-center gap-3">
            <span>Download CV</span>
            <MdFileDownload className="text-[16px]" />
          </div>
        </button>
      </div>
    </nav>
  );
};

export default MainNav;

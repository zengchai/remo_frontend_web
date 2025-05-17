import React, { useEffect } from "react";
import { MdOutlineSportsMotorsports } from "react-icons/md";
import { Link, NavLink } from "react-router-dom";
import { navbarElement } from "../data/navbarElement";
import { GoSignOut } from "react-icons/go";
import { useAuth } from "../contexts/AuthProvider";

const Navbar = () => {
  const { signout, isAuthenticated } = useAuth();

  return (
    <div className="flex justify-between px-10 py-6 items-center">
      <Link
        to="/"
        onClick={() => {}}
        className="flex items-center gap-3 flex text-2xl font-extrabold tracking-tight dark:text-white text-slate-900"
      >
        <MdOutlineSportsMotorsports />
        <span>ReMo</span>
      </Link>
      {isAuthenticated ? (
        <div className="flex gap-4">
          {navbarElement.map((element) => (
            <Link key={element.title} to={`/${element.title}`} className="flex">
              {element.title}
            </Link>
          ))}
          <Link
            to="/signout"
            onClick={() => {
              signout();
            }}
          >
            <GoSignOut className="mt-1" />
          </Link>
        </div>
      ) : (
        <Link to="/signin" onClick={() => {}}>
          <span>Sign In</span>
        </Link>
      )}
    </div>
  );
};

export default Navbar;

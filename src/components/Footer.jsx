"use client";
import { AiOutlineHome } from "react-icons/ai";
import { FaRegStar } from "react-icons/fa";
import { FiMessageCircle } from "react-icons/fi";
import { CgProfile } from "react-icons/cg";
import { useState } from "react";

const Footer = () => {
  const [active, setActive] = useState("home");
  return (
    <div className="fixed bottom-0 left-0 w-full bg-gray-300/40 flex p-4 justify-around rounded-4xl z-50">
      <AiOutlineHome
        size={30}
        onClick={() => setActive("home")}
        className={active === "home" ? "text-[#f2968f]" : "text-black"}
      />
      <FaRegStar
        size={30}
        onClick={() => setActive("star")}
        className={active === "star" ? "text-[#f2968f]" : "text-black"}
      />
      <FiMessageCircle
        size={30}
        onClick={() => setActive("messages")}
        className={active === "messages" ? "text-[#f2968f]" : "text-black"}
      />
      <CgProfile
        size={30}
        onClick={() => setActive("profile")}
        className={active === "profile" ? "text-[#f2968f]" : "text-black"}
      />
    </div>
  );
};

export default Footer;

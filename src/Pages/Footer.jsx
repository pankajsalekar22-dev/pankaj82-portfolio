import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white py-8 mt-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">

        {/* Left */}
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} Pankaj Salekar. All rights reserved.
        </p>

        {/* Center */}
        <p className="text-green-300 font-semibold">
          Built with React ⚛️ & Tailwind 🌿
        </p>

        {/* Right Social */}
        <div className="flex gap-5 text-2xl">
          <a
            href="https://github.com/pankajsalekar22-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-400"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/pankaj-s-6720b3112/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-400"
          >
            <FaLinkedin />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
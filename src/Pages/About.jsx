import React from 'react'
import Photo from "../assets/photo.png";
import { FiDownload } from "react-icons/fi";

const About = () => {
  return (
 <section
      id="home"
      className="bg-slate-900 text-white min-h-screen flex items-center pt-20 md:ml-20"
    >
      <div className="max-w-7xl mx-auto w-full px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-12">

        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hi, I am{" "}
            <span className="text-green-400">
              Pankaj 👋
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-300 leading-8">
            I am an aspiring Frontend Web Developer dedicated to enhancing my
            skills in modern web technologies such as HTML, CSS, JavaScript,
            React.js, and Tailwind CSS. I am actively seeking an internship or
            entry-level position where I can apply my knowledge and grow
            professionally.
          </p>

          <a
            href="https://drive.google.com/file/d/1HPrMx-AAk_Fo56dXli8gVnUkviPVcvdV/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="mt-8 px-6 py-3 bg-green-400 hover:bg-green-500 text-black rounded-full flex items-center gap-2 font-semibold">
              Resume <FiDownload />
            </button>
          </a>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src={Photo}
            alt="Pankaj"
            className="w-72 h-72 md:w-[420px] md:h-[420px] rounded-full object-cover border-4 border-green-400 shadow-xl"
          />
        </div>

      </div>
    </section>
  );
};

export default About;
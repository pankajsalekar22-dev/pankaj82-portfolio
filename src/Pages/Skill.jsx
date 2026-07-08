import React from 'react'

const Skill = () => {


   const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Tailwind CSS",
    "Git & GitHub",
    "Responsive Design",
    "Material UI",
    "Redux Tookit",
    "Node JS",
    "MongoDB",
    "ExpressJS"
  ];

  return (
     <div className="bg-slate-900 text-white px-6 py-10">

      {/* Heading */}
      <h1 className="text-4xl font-bold text-green-400 text-center mb-10">
        My Skills
      </h1>

      {/* Skills Grid */}
      <div className="max-w-5xl mx-auto grid gap-4 sm:grid-cols-2 md:grid-cols-3">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-slate-800  p-4 rounded-lg text-center 
            hover:bg-slate-600 hover:scale-105 hover:border-green-900 
            transition-all duration-300 cursor-pointer shadow-md"
          >
            {skill}
          </div>
        ))}

      </div>
    </div>
  )
}

export default Skill;
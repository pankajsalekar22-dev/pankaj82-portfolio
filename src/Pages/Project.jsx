import React from 'react'


const Project = () => {

  const projects = [
    {
      title: "Portfolio Website",
      desc: "Built a responsive portfolio using React.js and Tailwind CSS with modern UI and routing.",
    },
    {
      title: "Todo App",
      desc: "A simple Todo app with add, delete and update features using React state management.",
    },
    {
      title: "E-Commerce UI",
      desc: "Responsive e-commerce UI with product listing and cart layout.",
    },
  ];

 
    
  return (
    <div className="bg-slate-900 text-white px-6 py-10">

      {/* Heading */}
      <h1 className="text-4xl font-bold text-green-400 text-center mb-10">
        My Projects
      </h1>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {projects.map((proj, index) => (
          <div
            key={index}
            className="bg-slate-800 p-6 rounded-xl shadow-md 
            hover:scale-105 hover:shadow-green-400/30 
            transition-all duration-300 cursor-pointer"
          >
            <h2 className="text-xl font-semibold mb-2">
              {proj.title}
            </h2>

            <p className="text-gray-300 text-sm leading-relaxed">
              {proj.desc}
            </p>

            {/* Button */}
            {/* <button className="mt-4 px-4 py-2 bg-green-400 text-black rounded-full text-sm hover:bg-green-300 transition">
              View Project
            </button> */}
          </div>
        ))}

      </div>
    </div>
  )
}

export default Project;
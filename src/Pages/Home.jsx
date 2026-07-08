import React from 'react'

const Home = () => {
  return (
    <div className="flex items-center px-6 scroll-mt-20">

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <h1 className="text-4xl font-bold mb-6 text-green-400 mt-5">
          About Me
        </h1>

        {/* Content Box */}
        <div className="text-gray-300 leading-relaxed space-y-4">

          <p>
            Hi, I am <span className="text-white font-semibold">Pankaj</span>, an aspiring Frontend Web Developer.
            I love building responsive and user-friendly web applications using modern technologies.
          </p>

          <p>
            I have skills in <span className="text-white">HTML, CSS, JavaScript, React.js, and Tailwind CSS</span>.
            I am continuously improving myself by building projects and learning new concepts.
          </p>

          <p>
            Previously, I worked in data management and customer onboarding, which improved my
            communication, attention to detail, and problem-solving skills.
          </p>

          <p>
            Currently, I am looking for an internship or entry-level opportunity where I can grow as a developer.
          </p>
           {/* Achievement */}
          <div className="p-4 border border-green-400 rounded-lg bg-slate-800">
            🏆 I have won <span className="text-green-400 font-semibold">Performance Award 4 times</span> for my work and dedication.
          </div>

        </div>

      </div>
    </div>
  )
}

export default Home;
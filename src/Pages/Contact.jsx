import React, { useRef } from 'react'
import { FaGithub, FaLinkedin } from "react-icons/fa";
import emailjs from '@emailjs/browser';
import { useState } from 'react';



const Contact = () => {

const form = useRef();
const [loading, setLoading] = useState(false);
const [success, setSuccess] = useState(false);
const [formData, setFormData] = useState({
  name: "",
  email: "",
  message: "",
})

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
    
  });
  
};


const sendEmail = (e) => {
  e.preventDefault();

  setLoading(true);
  setSuccess(false);

  emailjs.sendForm(
    'service_49d4zce',
    'template_ua2a8py',
    form.current,
    '3HudiIpbbCzqCRItH'
  )
  .then((result) => {
    setSuccess(true);
   form.current.reset();
    setLoading(false);
    
  })
  .catch((error) => {
    setLoading(false);
  });
};

  return (
    <div className="bg-slate-900 text-white px-6 py-10 flex items-center">

  <div className="max-w-4xl mx-auto w-full">

    {/* Main Heading */}
    <h1 className="text-4xl font-bold text-green-400 text-center mb-6">
      Contact Me
    </h1>

    {/* Get In Touch */}
    <div className="text-center mb-10">

      <h2 className="text-2xl font-semibold text-white mb-2">
        Get In Touch
      </h2>

      <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
        Although I’m not currently looking for any new opportunities,
        my inbox is always open. Whether you have a question or just want
        to say hi, I’ll try my best to get back to you!
      </p>

    </div>

    {/* Form */}
    <div className="bg-slate-800 p-6 rounded-xl shadow-md">

      <form ref={form} onSubmit={sendEmail}
      className="flex flex-col gap-4">

        <input
        name="user_name"
        onChange={handleChange}
          type="text"
          placeholder="Your Name"
          className="p-3 rounded bg-slate-700 text-white outline-none focus:ring-2 focus:ring-green-400"
        />

        <input
        name="user_email"
         onChange={handleChange}
          type="email"
          placeholder="Your Email"
          className="p-3 rounded bg-slate-700 text-white outline-none focus:ring-2 focus:ring-green-400"
        />

        <textarea
        name="message"
         onChange={handleChange}
          rows="5"
          placeholder="Your Message"
          className="p-3 rounded bg-slate-700 text-white outline-none focus:ring-2 focus:ring-green-400"
        ></textarea>

        <button
  type="submit"
  disabled={
    !formData.user_name ||
    !formData.user_email ||
    !formData.message ||
    loading}
  className={`py-3 rounded-full font-semibold transition
  ${loading ? "bg-gray-500" : "bg-green-400 hover:bg-green-300"} text-black`}
>
  {loading ? "Sending..." : "Send Message"}
</button>
{success && (
  <p className="text-green-400 text-center mt-4">
    Message sent successfully! ✅
  </p>
)}
      </form>

      {/* Social Icons */}
      <div className="flex justify-center gap-6 mt-6 text-3xl">

        <a
          href="https://github.com/pankajsalekar22-dev"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-400 transition"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/pankaj-s-6720b3112/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-400 transition"
        >
          <FaLinkedin />
        </a>

      </div>

    </div>
  </div>
</div>
  )
}

export default Contact;
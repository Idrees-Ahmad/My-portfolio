import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

function Footer() {
  return (
    <footer
      className="
      bg-gray-100
      dark:bg-slate-950
      text-slate-900
      dark:text-white
      py-12
      relative
      z-[100]
      transition-colors
      duration-300
      "
    >
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Name */}

        <h2 className="text-3xl font-bold text-cyan-500 dark:text-cyan-400">
          Idrees Ahmad
        </h2>

        {/* Title */}

        <p className="text-slate-600 dark:text-gray-400 mt-3">
          MERN Stack Developer | Data Analyst
        </p>

        {/* Social Icons */}

        <div className="flex justify-center items-center gap-8 mt-8 text-4xl">

          {/* Github */}

          <a
            href="https://github.com/Idrees-Ahmad"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer"
          >
            <FaGithub
              className="
              text-slate-700
              dark:text-white
              hover:text-cyan-500
              dark:hover:text-cyan-400
              hover:scale-110
              transition
              duration-300
              "
            />
          </a>

          {/* LinkedIn */}

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer"
          >
            <FaLinkedin
              className="
              text-slate-700
              dark:text-white
              hover:text-cyan-500
              dark:hover:text-cyan-400
              hover:scale-110
              transition
              duration-300
              "
            />
          </a>

          {/* WhatsApp */}

          <a
            href="https://wa.me/923469399253?text=Hello%20Idrees"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer"
          >
            <FaWhatsapp
              className="
              text-slate-700
              dark:text-white
              hover:text-green-500
              hover:scale-110
              transition
              duration-300
              "
            />
          </a>

          {/* Email */}

          <a
            href="mailto:idrees.ahmad.cs@gmail.com?subject=Portfolio Contact"
            className="cursor-pointer"
          >
            <MdEmail
              className="
              text-slate-700
              dark:text-white
              hover:text-red-500
              hover:scale-110
              transition
              duration-300
              "
            />
          </a>

        </div>

        {/* Copyright */}

        <div className="border-t border-gray-300 dark:border-gray-800 mt-10 pt-6">

          <p className="text-slate-600 dark:text-gray-500 text-sm">
            © {new Date().getFullYear()} Idrees Ahmad. All rights reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
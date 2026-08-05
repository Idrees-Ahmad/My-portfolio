import { useState } from "react";
import { Link } from "react-scroll";

import {
  FaGithub,
  FaLinkedin,
  FaMoon,
  FaSun,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import { useTheme } from "../../context/ThemeContext";


function Navbar() {

  const [menu, setMenu] = useState(false);

  const { darkMode, setDarkMode } = useTheme();


  const links = [
    "home",
    "about",
    "skills",
    "experience",
    "projects",
    "contact",
  ];


  return (

    <nav
      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      bg-white
      text-slate-900
      dark:bg-slate-950
      dark:text-white
      shadow-lg
      transition-colors
      duration-300
      "
    >


      <div className="max-w-7xl mx-auto px-6">


        <div className="flex justify-between items-center h-20">



          {/* Logo */}

          <h1 className="
          text-3xl
          font-bold
          text-cyan-400
          ">

        IA.dev
          
          <span className="
          text-slate-900
          dark:text-white
          ">
          .
          </span>

          </h1>




          {/* Desktop Menu */}

          <ul className="hidden lg:flex gap-8">


            {
              links.map((link)=>(

                <li key={link}>


                  <Link

                  to={link}

                  spy={true}

                  smooth={true}

                  duration={500}

                  offset={-70}

                  activeClass="text-cyan-400"

                  className="
                  capitalize
                  cursor-pointer
                  text-slate-700
                  dark:text-gray-300
                  hover:text-cyan-400
                  transition
                  "

                  >

                  {link}

                  </Link>


                </li>


              ))
            }


          </ul>





          {/* Icons */}

          <div className="hidden lg:flex items-center gap-5">


            <a
            href="https://github.com/Idrees-Ahmad"
            target="_blank"
            rel="noreferrer"
            >

              <FaGithub
              className="
              text-xl
              text-slate-700
              dark:text-white
              hover:text-cyan-400
              transition
              "
              />

            </a>




      <a
  href="https://www.linkedin.com/in/idrees-ahmad-cs"
  target="_blank"
  rel="noopener noreferrer"
  className="relative z-[9999] inline-flex cursor-pointer"
>
  <FaLinkedin
    className="text-xl text-slate-700 dark:text-white hover:text-cyan-400 transition"
  />
</a>





            {/* Theme Button */}

            <button

            onClick={()=>setDarkMode(!darkMode)}

            className="
            text-xl
            text-slate-700
            dark:text-white
            hover:text-cyan-400
            transition
            "

            >

            {
              darkMode
              ?
              <FaSun/>
              :
              <FaMoon/>
            }

            </button>





            {/* CV Button */}

            <a

            href="/resume.pdf"

            download

            className="
            bg-cyan-500
            hover:bg-cyan-600
            text-white
            px-5
            py-2
            rounded-full
            transition
            "

            >

            Download CV

            </a>



          </div>






          {/* Mobile Button */}

          <button

          className="
          lg:hidden
          text-2xl
          text-slate-800
          dark:text-white
          "

          onClick={()=>setMenu(!menu)}

          >

          {
            menu
            ?
            <FaTimes/>
            :
            <FaBars/>
          }


          </button>



        </div>



      </div>






      {/* Mobile Menu */}


      {
        menu && (

          <div
          className="
          lg:hidden
          bg-white
          dark:bg-slate-900
          py-6
          "
          >


            <ul className="
            flex
            flex-col
            items-center
            gap-6
            ">


            {
              links.map((link)=>(


                <li key={link}>


                  <Link

                  to={link}

                  smooth={true}

                  duration={500}

                  offset={-70}

                  onClick={()=>setMenu(false)}

                  className="
                  capitalize
                  cursor-pointer
                  text-slate-700
                  dark:text-white
                  hover:text-cyan-400
                  "

                  >

                  {link}

                  </Link>



                </li>


              ))
            }


            </ul>


          </div>


        )
      }



    </nav>

  );

}


export default Navbar;
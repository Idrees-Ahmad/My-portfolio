import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import profile from "../../assets/profile.png";

import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

import {
  SiJavascript,
  SiPython,
} from "react-icons/si";


function Hero() {


  return (

    <section
      id="home"
      className="
      min-h-screen
      bg-white
      dark:bg-slate-950
      text-slate-900
      dark:text-white
      flex
      items-center
      relative
      overflow-hidden
      pt-20
      transition-colors
      duration-300
      "
    >



      {/* Background Glow */}


      <div
      className="
      absolute
      w-72
      h-72
      bg-cyan-400/20
      rounded-full
      blur-3xl
      top-20
      left-10
      "
      ></div>



      <div
      className="
      absolute
      w-80
      h-80
      bg-blue-500/20
      rounded-full
      blur-3xl
      bottom-10
      right-10
      "
      ></div>






      <div
      className="
      max-w-7xl
      mx-auto
      px-6
      grid
      lg:grid-cols-2
      gap-16
      items-center
      relative
      z-10
      "
      >






      {/* LEFT SIDE */}



      <motion.div

      initial={{opacity:0,x:-80}}

      animate={{opacity:1,x:0}}

      transition={{duration:1}}

      >



      <p
      className="
      text-cyan-500
      text-lg
      font-semibold
      "
      >

      Hello, I'm

      </p>




      <h1
      className="
      text-5xl
      lg:text-7xl
      font-extrabold
      mt-3
      "
      >

      Idrees Ahmad

      </h1>





      <div
      className="
      text-2xl
      lg:text-3xl
      font-bold
      text-cyan-500
      mt-5
      h-12
      "
      >


      <TypeAnimation

      sequence={[

      "MERN Stack Developer",
      2000,

      "React Frontend Developer",
      2000,

      "Data Analyst",
      2000,

      "Python Developer",
      2000

      ]}

      speed={40}

      repeat={Infinity}

      />


      </div>







      <p
      className="
      text-gray-600
      dark:text-gray-400
      leading-8
      mt-8
      max-w-xl
      "
      >

      Computer Science graduate passionate about building modern web
      applications and transforming data into meaningful insights.

      Experienced in MERN Stack development with React, Node.js,
      Express, and MongoDB. Also skilled in Data Analysis using Python,
      SQL, Pandas, NumPy, Matplotlib, Seaborn, and Excel.

      </p>








      {/* Buttons */}


      <div
      className="
      flex
      flex-wrap
      gap-5
      mt-10
      "
      >



      <a

      href="#projects"

      className="
      bg-cyan-500
      hover:bg-cyan-600
      text-white
      px-8
      py-3
      rounded-full
      font-semibold
      transition
      "

      >

      View Projects

      </a>





      <a

      href="/resume.pdf"

      download

      className="
      border
      border-cyan-500
      px-8
      py-3
      rounded-full
      hover:bg-cyan-500
      hover:text-white
      transition
      "

      >

      Download CV

      </a>


      </div>








      {/* Social Icons */}



      <div
      className="
      flex
      gap-6
      mt-10
      text-3xl
      "
      >


      <a href="https://github.com/Idrees-Ahmad"
      target="_blank"
      rel="noreferrer">

      <FaGithub className="hover:text-cyan-400 transition"/>

      </a>



      <a href="https://linkedin.com/"
      target="_blank"
      rel="noreferrer">

      <FaLinkedin className="hover:text-cyan-400 transition"/>

      </a>



      <a href="https://wa.me/923469399253"
      target="_blank"
      rel="noreferrer">

      <FaWhatsapp className="hover:text-green-500 transition"/>

      </a>



      <a href="mailto:idrees.ahmad.cs@gmail.com">

      <MdEmail className="hover:text-red-400 transition"/>

      </a>


      </div>




      </motion.div>









      {/* RIGHT SIDE */}




      <motion.div

      initial={{opacity:0,x:80}}

      animate={{opacity:1,x:0}}

      transition={{duration:1}}

      className="
      flex
      justify-center
      relative
      "

      >




      <div
      className="
      w-80
      h-80
      lg:w-96
      lg:h-96
      rounded-full
      bg-gradient-to-r
      from-cyan-500
      to-blue-600
      p-2
      shadow-2xl
      ">





      <div
      className="
      w-full
      h-full
      rounded-full
      bg-white
      dark:bg-slate-900
      flex
      items-center
      justify-center
      ">



      <span
      className="
      text-8xl
      font-bold
      text-cyan-400
      "
      >

     <img
  src={profile}
  alt="Idrees Ahmad"
  className="w-full h-full object-cover rounded-full"
/>

      </span>



      </div>


      </div>






      {/* Floating Icons */}



      <div className="
      absolute
      top-5
      left-0
      bg-white
      dark:bg-slate-800
      shadow-lg
      p-4
      rounded-full
      text-cyan-400
      text-3xl
      ">

      <FaReact/>

      </div>





      <div className="
      absolute
      bottom-10
      left-5
      bg-white
      dark:bg-slate-800
      shadow-lg
      p-4
      rounded-full
      text-green-500
      text-3xl
      ">

      <FaNodeJs/>

      </div>






      <div className="
      absolute
      top-10
      right-5
      bg-white
      dark:bg-slate-800
      shadow-lg
      p-4
      rounded-full
      text-yellow-400
      text-3xl
      ">

      <SiJavascript/>

      </div>





      <div className="
      absolute
      bottom-5
      right-0
      bg-white
      dark:bg-slate-800
      shadow-lg
      p-4
      rounded-full
      text-blue-400
      text-3xl
      ">

      <SiPython/>

      </div>



      </motion.div>



      </div>



    </section>

  );

}


export default Hero;
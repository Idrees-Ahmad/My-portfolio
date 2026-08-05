import { motion } from "framer-motion";
import profile from "../../assets/profile.png";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaDatabase,
} from "react-icons/fa";


function About() {

  return (

    <section
      id="about"
      className="
      bg-white
      text-slate-900
      dark:bg-slate-900
      dark:text-white
      py-28
      px-6
      transition-colors
      duration-500
      "
    >

      <div className="max-w-7xl mx-auto">


        {/* Heading */}

        <motion.div

          initial={{ opacity:0, y:80 }}

          whileInView={{ opacity:1, y:0 }}

          transition={{ duration:0.8 }}

          viewport={{ once:true }}

          className="text-center"

        >

          <h4 className="
          text-cyan-400
          text-lg
          font-semibold
          ">
            Get To Know
          </h4>


          <h2 className="
          text-5xl
          font-bold
          mt-3
          ">
            About Me
          </h2>


          <div className="
          w-24
          h-1
          bg-cyan-500
          mx-auto
          mt-5
          rounded-full
          "></div>


        </motion.div>





        <div className="
        grid
        lg:grid-cols-2
        gap-16
        mt-20
        items-center
        ">



        {/* Profile Card */}


      {/* Profile Card */}

<motion.div

initial={{
opacity:0,
x:-80,
scale:0.8
}}

whileInView={{
opacity:1,
x:0,
scale:1
}}

transition={{
duration:1
}}

viewport={{
once:true
}}

className="flex justify-center"

>


<div
className="
relative
w-80
h-80
rounded-3xl
bg-gradient-to-r
from-cyan-500
to-blue-600
p-1
shadow-2xl
"
>


<div
className="
w-full
h-full
bg-gray-100
dark:bg-slate-800
rounded-3xl
flex
items-center
justify-center
overflow-hidden
"
>


<img
src={profile}
alt="Idrees Ahmad"
className="
w-72
h-72
object-cover
rounded-full
border-4
border-cyan-400
shadow-2xl
transition
duration-500
hover:scale-110
"
/>


</div>



<div
className="
absolute
-top-5
right-5
w-24
h-24
bg-cyan-400
rounded-full
blur-3xl
opacity-40
"
></div>



<div
className="
absolute
-bottom-5
left-5
w-28
h-28
bg-blue-500
rounded-full
blur-3xl
opacity-30
"
></div>



</div>


</motion.div>







        {/* Right Content */}


        <motion.div

        initial={{opacity:0,x:80}}

        whileInView={{opacity:1,x:0}}

        transition={{duration:1}}

        viewport={{once:true}}

        >




        {/* Cards */}


        <div className="
        grid
        md:grid-cols-3
        gap-5
        ">


        <div className="
        bg-gray-100
        dark:bg-slate-800
        rounded-2xl
        p-6
        text-center
        hover:-translate-y-2
        hover:bg-gray-200
        dark:hover:bg-slate-700
        transition
        duration-300
        ">


        <FaLaptopCode
        className="
        text-cyan-400
        text-4xl
        mx-auto
        mb-4
        "
        />


        <h3 className="font-bold text-xl">
        Experience
        </h3>


        <p className="
        text-gray-600
        dark:text-gray-400
        mt-2
        ">
        1+ Year MERN
        </p>


        </div>





        <div className="
        bg-gray-100
        dark:bg-slate-800
        rounded-2xl
        p-6
        text-center
        hover:-translate-y-2
        hover:bg-gray-200
        dark:hover:bg-slate-700
        transition
        duration-300
        ">


        <FaDatabase
        className="
        text-cyan-400
        text-4xl
        mx-auto
        mb-4
        "
        />


        <h3 className="font-bold text-xl">
        Data Analysis
        </h3>


        <p className="
        text-gray-600
        dark:text-gray-400
        mt-2
        ">
        7+ Months
        </p>


        </div>





        <div className="
        bg-gray-100
        dark:bg-slate-800
        rounded-2xl
        p-6
        text-center
        hover:-translate-y-2
        hover:bg-gray-200
        dark:hover:bg-slate-700
        transition
        duration-300
        ">


        <FaGraduationCap
        className="
        text-cyan-400
        text-4xl
        mx-auto
        mb-4
        "
        />


        <h3 className="font-bold text-xl">
        Education
        </h3>


        <p className="
        text-gray-600
        dark:text-gray-400
        mt-2
        ">
        BS Computer Science
        </p>


        </div>


        </div>







        {/* SAME PARAGRAPH */}


        <p className="
        text-gray-600
        dark:text-gray-400
        leading-8
        mt-10
        text-justify
        ">


<span className="text-cyan-400 font-semibold">
Idrees Ahmad
</span>{" "}
is a Computer Science graduate from Shaheed Benazir Bhutto University, Sheringal,
with a strong passion for Full Stack Web Development and Data Analysis.

He has completed professional MERN Stack training and has one year of experience
developing modern, responsive, and scalable web applications using React.js,
Node.js, Express.js, MongoDB, JavaScript, and related technologies.

Alongside web development, he has seven months of experience in Data Analysis,
working with Python, SQL, Pandas, NumPy, Matplotlib, Seaborn, and Excel to clean,
analyze, and visualize data for meaningful insights.

He has built several real-world projects, including Real Estate Management Systems,
E-Commerce applications, and data analysis dashboards. He enjoys solving complex
problems through technology and continuously improving his skills to create
impactful software solutions.


        </p>







        {/* Statistics */}


        <div className="
        grid
        grid-cols-2
        md:grid-cols-4
        gap-5
        mt-12
        ">


        {
          [
            ["15+","Projects"],
            ["20+","Technologies"],
            ["1+","Years Experience"],
            ["100%","Dedication"]

          ].map((item,index)=>(


          <div
          key={index}
          className="
          bg-gray-100
          dark:bg-slate-800
          rounded-xl
          p-5
          text-center
          hover:scale-105
          transition
          "
          >


          <h2 className="
          text-4xl
          font-bold
          text-cyan-400
          ">

          {item[0]}

          </h2>


          <p className="
          text-gray-600
          dark:text-gray-400
          mt-2
          ">

          {item[1]}

          </p>


          </div>


          ))
        }


        </div>







        <a

        href="#contact"

        className="
        inline-block
        mt-10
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

        Contact Me

        </a>



        </motion.div>



        </div>



      </div>


    </section>

  );

}


export default About;
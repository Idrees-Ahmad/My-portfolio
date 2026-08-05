import { motion } from "framer-motion";
import { skillCategories } from "../../data/skills";


function Skills() {

  return (

    <section
      id="skills"
      className="
      bg-white
      text-slate-900
      dark:bg-slate-950
      dark:text-white
      py-28
      px-6
      transition-colors
      duration-300
      "
    >

      <div className="max-w-7xl mx-auto">


        {/* Heading */}

        <motion.div

          initial={{opacity:0,y:80}}

          whileInView={{opacity:1,y:0}}

          transition={{duration:0.8}}

          viewport={{once:true}}

          className="text-center"

        >


          <h4 className="
          text-cyan-400
          text-lg
          font-semibold
          ">
            What I Know
          </h4>


          <h2 className="
          text-5xl
          font-bold
          mt-3
          ">
            My Skills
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





        {/* Skills Cards */}


        <div className="
        grid
        lg:grid-cols-2
        gap-10
        mt-20
        ">


        {
          skillCategories.map((category,index)=>(


          <motion.div

          key={category.title}


          initial={{
            opacity:0,
            y:80
          }}


          whileInView={{
            opacity:1,
            y:0
          }}


          transition={{
            duration:0.7,
            delay:index*0.1
          }}


          viewport={{
            once:true
          }}


          className="
          bg-slate-100
          dark:bg-slate-900
          rounded-3xl
          p-8
          border
          border-slate-200
          dark:border-slate-800
          hover:border-cyan-500
          hover:-translate-y-2
          transition
          duration-300
          "

          >



          <h3 className="
          text-2xl
          font-bold
          text-cyan-400
          mb-8
          ">

          {category.title}

          </h3>






          {
            category.skills.map((skill)=>(


            <div
            key={skill.name}
            className="mb-7"
            >



            <div className="
            flex
            justify-between
            mb-2
            text-slate-700
            dark:text-gray-300
            ">


            <span>
            {skill.name}
            </span>


            <span className="
            text-cyan-500
            font-semibold
            ">
            {skill.level}%
            </span>


            </div>





            <div className="
            w-full
            bg-slate-300
            dark:bg-slate-700
            h-3
            rounded-full
            overflow-hidden
            ">


            <motion.div

            initial={{
              width:0
            }}


            whileInView={{
              width:`${skill.level}%`
            }}


            transition={{
              duration:1
            }}


            viewport={{
              once:true
            }}


            className="
            bg-gradient-to-r
            from-cyan-400
            to-blue-500
            h-full
            rounded-full
            "

            >


            </motion.div>


            </div>




            </div>


            ))
          }




          </motion.div>


          ))
        }


        </div>




      </div>


    </section>


  );

}


export default Skills;
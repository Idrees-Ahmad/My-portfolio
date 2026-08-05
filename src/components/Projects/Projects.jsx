import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "../../data/projects";


function Projects() {

  return (

    <section
      id="projects"
      className="
      w-full
      bg-white
      dark:bg-slate-950
      text-slate-900
      dark:text-white
      py-32
      transition-colors
      duration-300
      "
    >


      <div
      className="
      w-full
      max-w-7xl
      mx-auto
      px-6
      lg:px-12
      "
      >




        {/* Heading */}


        <motion.div

        initial={{
          opacity:0,
          y:60
        }}

        whileInView={{
          opacity:1,
          y:0
        }}

        transition={{
          duration:0.8
        }}

        viewport={{
          once:true
        }}

        className="
        text-center
        mb-20
        "

        >


          <h4
          className="
          text-cyan-500
          text-lg
          font-semibold
          "
          >

          My Work

          </h4>




          <h2
          className="
          text-5xl
          font-bold
          mt-3
          "
          >

          Projects

          </h2>




          <div
          className="
          w-24
          h-1
          bg-cyan-500
          mx-auto
          mt-5
          rounded-full
          "
          ></div>



        </motion.div>








        {/* Project Cards */}


        <div
        className="
        grid
        grid-cols-1
        md:grid-cols-2
        gap-10
        "
        >



        {
          projects.map((project,index)=>(


          <motion.div


          key={project.id}


          initial={{
            opacity:0,
            y:70
          }}


          whileInView={{
            opacity:1,
            y:0
          }}


          transition={{
            duration:0.6,
            delay:index*0.1
          }}


          viewport={{
            once:true
          }}


          whileHover={{
            y:-8
          }}



          className="
          w-full
          bg-slate-100
          dark:bg-slate-900
          rounded-3xl
          overflow-hidden
          border
          border-slate-300
          dark:border-slate-800
          hover:border-cyan-400
          transition
          duration-300
          shadow-xl
          "

          >






          {/* Image */}


          <img

          src={project.image}

          alt={project.title}

          className="
          w-full
          h-64
          object-cover
          "

          />








          {/* Content */}


          <div
          className="
          p-8
          "
          >



          <h3
          className="
          text-2xl
          font-bold
          text-cyan-500
          "
          >

          {project.title}

          </h3>







          <p
          className="
          text-gray-600
          dark:text-gray-400
          mt-4
          leading-7
          "
          >

          {project.description}

          </p>









          {/* Technologies */}


          <div
          className="
          flex
          flex-wrap
          gap-3
          mt-6
          "
          >



          {
            project.technologies.map((tech)=>(


              <span

              key={tech}

              className="
              bg-cyan-500/20
              text-cyan-600
              dark:text-cyan-400
              px-3
              py-1
              rounded-full
              text-sm
              "

              >

              {tech}

              </span>


            ))
          }



          </div>










          {/* Buttons */}



          <div
          className="
          flex
          gap-4
          mt-8
          "
          >



          <a

          href={project.github}

          target="_blank"

          rel="noreferrer"

          className="
          flex
          items-center
          gap-2
          bg-slate-200
          dark:bg-slate-800
          hover:bg-cyan-500
          hover:text-white
          px-5
          py-3
          rounded-xl
          transition
          "

          >

          <FaGithub/>

          GitHub

          </a>







          <a

          href={project.live}

          target="_blank"

          rel="noreferrer"

          className="
          flex
          items-center
          gap-2
          bg-cyan-500
          hover:bg-cyan-600
          text-white
          px-5
          py-3
          rounded-xl
          transition
          "

          >

          <FaExternalLinkAlt/>

          Live

          </a>






          </div>





          </div>





          </motion.div>


          ))
        }




        </div>





      </div>


    </section>

  );

}


export default Projects;
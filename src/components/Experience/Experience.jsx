import { motion } from "framer-motion";
import { experienceData } from "../../data/experience";


function Experience() {

  return (

    <section
      id="experience"
      className="
      bg-white
      dark:bg-slate-900
      text-slate-900
      dark:text-white
      pt-40
      pb-32
      px-6
      transition-colors
      duration-300
      "
    >


      <div className="max-w-6xl mx-auto">



        {/* Heading */}

        <motion.div

          initial={{
            opacity:0,
            y:70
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

          className="text-center"

        >


          <h4
          className="
          text-cyan-500
          text-lg
          font-semibold
          "
          >
            My Journey
          </h4>



          <h2
          className="
          text-5xl
          font-bold
          mt-3
          "
          >
            Experience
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







        {/* Timeline */}


        <div
        className="
        relative
        mt-20
        ">


          {/* Timeline Line */}

          <div
          className="
          absolute
          left-5
          md:left-1/2
          top-0
          bottom-0
          w-1
          bg-cyan-500
          md:-translate-x-1/2
          "
          ></div>






          {
            experienceData.map((item,index)=>(


              <motion.div

              key={item.id}

              initial={{
                opacity:0,
                x:index%2===0?-80:80
              }}

              whileInView={{
                opacity:1,
                x:0
              }}

              transition={{
                duration:0.7
              }}

              viewport={{
                once:true
              }}

              className={`
              relative
              flex
              mb-16
              ${
                index%2===0
                ?
                "md:justify-start"
                :
                "md:justify-end"
              }
              `}

              >






              <div
              className="
              relative
              w-full
              md:w-5/12
              bg-slate-100
              dark:bg-slate-800
              p-7
              rounded-3xl
              border
              border-slate-300
              dark:border-slate-700
              hover:border-cyan-400
              hover:-translate-y-2
              transition
              duration-300
              ml-12
              md:ml-0
              "
              >






              {/* Circle */}

              <div
              className="
              absolute
              -left-[39px]
              md:left-auto
              md:-right-[39px]
              top-8
              w-7
              h-7
              rounded-full
              bg-cyan-400
              border-4
              border-white
              dark:border-slate-900
              "
              ></div>







              <span
              className="
              text-cyan-500
              text-sm
              font-semibold
              "
              >

              {item.year}

              </span>






              <h3
              className="
              text-2xl
              font-bold
              mt-3
              "
              >

              {item.title}

              </h3>






              <h4
              className="
              text-gray-600
              dark:text-gray-400
              mt-2
              font-medium
              "
              >

              {item.company}

              </h4>







              <p
              className="
              text-gray-600
              dark:text-gray-400
              leading-7
              mt-5
              text-justify
              "
              >

              {item.description}

              </p>






              </div>






              </motion.div>


            ))
          }





        </div>





      </div>



    </section>

  );

}


export default Experience;
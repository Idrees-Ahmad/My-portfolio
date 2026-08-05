import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
} from "react-icons/fa";

import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";


function Contact() {

  const form = useRef();

  const [status, setStatus] = useState("");


  const sendEmail = (e) => {

    e.preventDefault();


    emailjs.sendForm(
      "service_25323li",
      "template_yw63yc6",
      form.current,
      {
        publicKey: "LP37IHyT_qTeObUoG",
      }
    )

    .then(() => {

      setStatus("Message sent successfully ✅");

      form.current.reset();

    })

    .catch(() => {

      setStatus("Message failed ❌");

    });

  };



  const contactInfo = [

    {
      icon:<FaEnvelope/>,
      title:"Email",
      text:"idrees.ahmad.cs@gmail.com",
      link:"mailto:idrees.ahmad.cs@gmail.com",
      color:"text-cyan-400"
    },


    {
      icon:<FaPhoneAlt/>,
      title:"WhatsApp",
      text:"+92 346 9399253",
      link:"https://wa.me/923469399253",
      color:"text-green-400"
    },


    {
      icon:<FaLinkedin/>,
      title:"LinkedIn",
      text:"linkedin.com/in/idrees-ahmad-cs",
      link:"https://www.linkedin.com/in/idrees-ahmad-cs",
      color:"text-blue-400"
    },


    {
      icon:<FaGithub/>,
      title:"GitHub",
      text:"github.com/Idrees-Ahmad",
      link:"https://github.com/Idrees-Ahmad",
      color:"text-slate-900 dark:text-white"
    },


    {
      icon:<FaMapMarkerAlt/>,
      title:"Location",
      text:"Lower Dir, Khyber Pakhtunkhwa, Pakistan",
      link:"https://maps.google.com/?q=Lower+Dir+Khyber+Pakhtunkhwa+Pakistan",
      color:"text-red-400"
    }

  ];



return (

<section
id="contact"
className="
bg-white
text-slate-900
dark:bg-slate-900
dark:text-white
py-24
px-6
"
>


<div className="max-w-7xl mx-auto">



<motion.div

initial={{opacity:0,y:70}}

whileInView={{opacity:1,y:0}}

transition={{duration:.7}}

viewport={{once:true}}

className="text-center"

>


<h4 className="text-cyan-400 font-semibold">
Get In Touch
</h4>


<h2 className="
text-5xl
font-bold
mt-2
">
Contact Me
</h2>



<div className="
w-24
h-1
bg-cyan-500
rounded-full
mx-auto
mt-5
"></div>


</motion.div>






<div className="
grid
lg:grid-cols-2
gap-12
mt-20
">





{/* Contact Information */}



<motion.div

initial={{opacity:0,x:-70}}

whileInView={{opacity:1,x:0}}

transition={{duration:.7}}

viewport={{once:true}}

className="space-y-6"

>


{

contactInfo.map((item,index)=>(


<a

key={index}

href={item.link}

target="_blank"

rel="noopener noreferrer"

className="
bg-gray-100
dark:bg-slate-800
rounded-2xl
p-6
flex
items-center
gap-5
hover:border
hover:border-cyan-400
duration-300
block
"

>


<div className={`${item.color} text-3xl`}>

{item.icon}

</div>




<div>


<h3 className="
font-bold
text-xl
">

{item.title}

</h3>



<p className="
text-gray-600
dark:text-gray-400
">

{item.text}

</p>



</div>



</a>


))

}


</motion.div>








{/* Contact Form */}



<motion.div

initial={{opacity:0,x:70}}

whileInView={{opacity:1,x:0}}

transition={{duration:.7}}

viewport={{once:true}}

>



<form

ref={form}

onSubmit={sendEmail}

className="
bg-gray-100
dark:bg-slate-800
rounded-3xl
p-8
space-y-6
"

>



<input

name="user_name"

type="text"

placeholder="Your Name"

required

className="
w-full
bg-white
dark:bg-slate-900
p-4
rounded-xl
outline-none
border
border-gray-300
dark:border-slate-700
focus:border-cyan-400
"

/>





<input

name="user_email"

type="email"

placeholder="Your Email"

required

className="
w-full
bg-white
dark:bg-slate-900
p-4
rounded-xl
outline-none
border
border-gray-300
dark:border-slate-700
focus:border-cyan-400
"

/>





<input

name="subject"

type="text"

placeholder="Subject"

required

className="
w-full
bg-white
dark:bg-slate-900
p-4
rounded-xl
outline-none
border
border-gray-300
dark:border-slate-700
focus:border-cyan-400
"

/>





<textarea

name="message"

rows="6"

placeholder="Your Message"

required

className="
w-full
bg-white
dark:bg-slate-900
p-4
rounded-xl
outline-none
border
border-gray-300
dark:border-slate-700
focus:border-cyan-400
resize-none
"

></textarea>





<button

type="submit"

className="
w-full
bg-cyan-500
hover:bg-cyan-600
py-4
rounded-xl
font-bold
duration-300
"

>

Send Message

</button>




{

status &&

<p className="
text-center
text-cyan-400
font-semibold
">

{status}

</p>

}



</form>


</motion.div>





</div>


</div>


</section>


);

}


export default Contact;
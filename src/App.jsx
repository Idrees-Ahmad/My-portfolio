import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import { useEffect, useState } from "react";
import Loading from "./components/Loading/Loading";


function App() {

  const [loading, setLoading] = useState(true);


  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);


    return () => clearTimeout(timer);

  }, []);



  if (loading) {
    return <Loading />;
  }



  return (

    <div className="w-full overflow-hidden px-6 lg:px-12">


      <Navbar />


      <Hero />


      <main className="w-full space-y-20">

        <About />

        <Skills />

        <Experience />

        <Projects />

        <Contact />

      </main>


      <Footer />


    </div>

  );
}


export default App;
import { Navbar } from "./components/Navbar";
import { Home } from "./components/Home";
import { About } from "./components/about";
import { Projects } from "./components/Projects";
import{Skills} from"./components/Skills";
import { Contact } from "./components/Contact.jsx";
import { Footer } from "./components/Footer";


export  function App() {
  return (
    <div className="bg-black min-h-screen text-white font-sans">
      <Navbar />
      <Home />
      <About/>
      <Projects />
      <Skills/>
       <Contact />
      <Footer /> 
      
    </div>
    
  );
}
export default App;
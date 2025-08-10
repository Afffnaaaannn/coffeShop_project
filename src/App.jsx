import NavBar from "./components/Navbar";
import Hero from "./sections/Hero";
import { ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import MessageSection from "./sections/messageSection";
import FlavourSection from "./sections/FlavourSection";
import Nutrition from "./sections/Nutrition";
import VideoSection from "./sections/VideoSection";
import FooterSection from "./sections/FooterSection";

gsap.registerPlugin(ScrollTrigger);

const App = () => {

  return (
    <main>
      <NavBar />
      <div>
        <div >
          <Hero/>
          <MessageSection />
          <FlavourSection/>
          <Nutrition/>
          
          <div className="">
           <VideoSection/>
          </div>

          <FooterSection/>

        </div>
      </div>
    </main>
  );
};

export default App;
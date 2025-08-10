
import FlavorTitle from "../components/FlavorTitle";
import FlavorSlider from "../components/FlavorSlider";

const FlavourSection = () => {
  return (
    <section className="flavor-section">
        <div className="h-full flex flex-col items-center relative lg:flex-row">
            <div className="lg:w-[57%] h-80 flex-none lg:h-full
            xl:mt-0 md:mt-20">
            <FlavorTitle/>
             </div>
             <div className="h-full">
            <FlavorSlider/>
            </div>
           
        </div>
    </section>
  )
}

export default FlavourSection;
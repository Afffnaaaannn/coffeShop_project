import { useGSAP } from "@gsap/react"
import { SplitText } from "gsap/all";
import { gsap } from "gsap";


const MessageSection = () => {
 

    useGSAP(()=>{
    const firstmsgSplit=SplitText.create(".first-message",{
        type:"words",
    });
    const secmsgSplit=SplitText.create(".second-message",{
        type:"words",
    });
    const paragraphSplit=SplitText.create(".message-content p",{
        type:"words,lines",
        linesClass:"paragraph-line",
    });
    gsap.to(firstmsgSplit.words,{
        color:"#faeade",
        ease:"power1.in",
        stagger:1,
        scrollTrigger:{
            trigger:".first-message",
            start:"top center",
            scrub:true,
            end:"30% center",
        }
    });
    gsap.to(secmsgSplit.words,{
        color:"#faeade",
        ease:"power1.in",
        stagger:1,
        scrollTrigger:{
            trigger:".second-message",
            start:"top center",
            scrub:true,
            end:"bottom center",
        }
    });
    const revealTl=gsap.timeline({
        delay:1,
        scrollTrigger:{
            trigger:".msg-text-scroll",
            start:"top 60%",
        }
    });
    revealTl.to(".msg-text-scroll",{
        duration:1,
        clipPath:"polygon(0% 0%,100% 0%,100% 100%,0% 100%",
        ease:"circ.inOut",
    });
    const paragraphTl=gsap.timeline({
        scrollTrigger:{
        trigger:".message-content p",
        start:"top center",
        }
    });
    paragraphTl.from(paragraphSplit.words,{
        rotate:3,
        yPercent:300,
        duration:1,
        stagger:0.02,
        ease:"power1.inOut",
    });

});



     return (
         <section className='message-content'>
            <div className="contaier mx-auto flex-center py-28 relative">
                <div className="w-full h-full">
                    <div className='msg-wrapper'>
                        <h1 className='first-message'>Stir up your fearless past and</h1>
                        <div style={{
                            clipPath:"polygon(0% 0%,0% 0% ,0% 100%,0% 100%)",

                            }}
                        className="msg-text-scroll">
                            <div className="bg-light-brown pb-3 md:pb-5 px-5">
                                <h2 className='text-red-brown'>Fuel Up</h2>
                            </div>
                        </div>
                        {/*2nd headline*/}
                        <h1 className='second-message'>
                            Your future with every gulp of Perfect Protien
                        </h1>
                    </div>
                    <div className="flex-center md:mt-20 mt-10">
                     <div className="max-w-md px-10 flex-center overflow-hidden">
                      <p>Rev up your rebel Spirit and feed the adventure of life with
                        SPYLT, where you are one chug away from epic nostalgia and
                         fearless fun.
                      </p>
                     </div>
                    </div>

                </div>
            </div>
         </section> );
}

export default MessageSection
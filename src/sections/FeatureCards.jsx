import { abilities } from "../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const FeatureCards = () => {
  const containerRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useGSAP(() => {
    gsap.fromTo(
      ".feature-card",
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom-=100",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="w-full padding-x-lg mt-20">
      <div className="mx-auto grid-3-cols">
        {abilities.map(({ imgPath, title, desc, color }, index) => (
          <div
            key={title}
            className="feature-card relative p-8 rounded-3xl border border-white/10 bg-white/5 overflow-hidden group hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl"
            style={{
              borderColor: hoveredIndex === index ? color : "rgba(255,255,255,0.1)",
              boxShadow: hoveredIndex === index ? `0 0 20px -5px ${color}40` : "none",
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Gradient Glow Effect on Hover */}
            <div 
              className="absolute -right-20 -top-20 size-60 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-[80px]"
              style={{ background: color }}
            />
            
            <div className="flex flex-col gap-6 relative z-10">
              <div 
                className="size-16 p-4 rounded-2xl bg-white/5 border border-white/5 group-hover:scale-110 transition-all duration-500 flex items-center justify-center"
                style={{
                  borderColor: hoveredIndex === index ? `${color}40` : "rgba(255,255,255,0.05)",
                  backgroundColor: hoveredIndex === index ? `${color}10` : "rgba(255,255,255,0.05)",
                }}
              >
                <div
                  className="w-full h-full transition-all duration-500"
                  style={{
                    maskImage: `url(${imgPath})`,
                    WebkitMaskImage: `url(${imgPath})`,
                    maskSize: "contain",
                    WebkitMaskSize: "contain",
                    maskRepeat: "no-repeat",
                    WebkitMaskRepeat: "no-repeat",
                    maskPosition: "center",
                    WebkitMaskPosition: "center",
                    // Fill from left to right animation
                    backgroundImage: `linear-gradient(to right, ${color} 50%, white 50%)`,
                    backgroundSize: "200% 100%",
                    backgroundPosition: hoveredIndex === index ? "left" : "right",
                    filter: hoveredIndex === index ? `drop-shadow(0 0 8px ${color})` : "none",
                  }}
                />
              </div>
              
              <div>
                <h3 
                  className="text-white text-2xl font-bold mb-3 transition-colors duration-300"
                  style={{ color: hoveredIndex === index ? color : "white" }}
                >
                  {title}
                </h3>
                <p className="text-white-50 text-lg leading-relaxed transition-colors duration-300 group-hover:text-white">
                  {desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureCards;
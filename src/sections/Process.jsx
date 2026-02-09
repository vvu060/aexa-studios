import { processSteps, processContent } from "../constants";
import TitleHeader from "../components/TitleHeader";
import { useState } from "react";

const Process = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="process" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title={processContent.title}
          sub={processContent.sub}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {processSteps.map((step, index) => (
            <div
              key={index}
              className="relative group p-8 rounded-3xl border border-white/10 bg-white/5 transition-all duration-500 overflow-hidden hover:-translate-y-2 hover:shadow-2xl"
              style={{
                borderColor: hoveredIndex === index ? step.color : "rgba(255,255,255,0.1)",
                boxShadow: hoveredIndex === index ? `0 0 20px -5px ${step.color}40` : "none",
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Animated Background Gradient on Hover */}
              <div 
                className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                style={{
                  background: hoveredIndex === index ? `linear-gradient(135deg, ${step.color}20 0%, transparent 100%)` : ""
                }}
              />

              <div className="flex flex-col items-center text-center gap-6 relative z-10">
                {/* Icon Container */}
                <div 
                  className="size-24 rounded-2xl flex items-center justify-center p-5 transition-all duration-500 group-hover:scale-110 bg-white/5"
                  style={{
                    backgroundColor: hoveredIndex === index ? `${step.color}15` : "rgba(255, 255, 255, 0.05)",
                    boxShadow: hoveredIndex === index ? `0 0 30px ${step.color}30` : "none",
                    border: hoveredIndex === index ? `1px solid ${step.color}30` : "1px solid rgba(255, 255, 255, 0.1)"
                  }}
                >
                  <div
                    className="w-full h-full transition-all duration-500"
                    style={{
                      maskImage: `url(${step.icon})`,
                      WebkitMaskImage: `url(${step.icon})`,
                      maskSize: "contain",
                      WebkitMaskSize: "contain",
                      maskRepeat: "no-repeat",
                      WebkitMaskRepeat: "no-repeat",
                      maskPosition: "center",
                      WebkitMaskPosition: "center",
                      backgroundImage: `linear-gradient(to top, ${step.color} 50%, white 50%)`,
                      backgroundSize: "100% 200%",
                      backgroundPosition: hoveredIndex === index ? "bottom" : "top",
                      filter: hoveredIndex === index ? `drop-shadow(0 0 8px ${step.color})` : "none",
                    }}
                  />
                </div>

                <div className="space-y-3">
                  <h3 
                    className="text-2xl font-bold transition-colors duration-300 relative inline-block"
                    style={{ color: hoveredIndex === index ? step.color : "white" }}
                  >
                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 text-7xl font-black opacity-5 select-none transition-colors duration-300"
                          style={{ color: hoveredIndex === index ? step.color : "white" }}>
                      0{index + 1}
                    </span>
                    {step.title}
                  </h3>
                  
                  <p className="text-white-60 leading-relaxed text-sm md:text-base font-medium">
                    {step.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;

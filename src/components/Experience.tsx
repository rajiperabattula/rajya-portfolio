"use client";
import { useState } from "react";
import { experiences } from "@/data/resume";

export default function Experience() {
  const [active, setActive] = useState(0);
  const exp = experiences[active];

  return (
    <section id="experience" className="py-24">
      <h2 className="flex items-center gap-3 text-2xl font-bold text-[#ccd6f6] mb-10">
        <span className="text-[#64ffda] font-mono text-xl">02.</span>
        Experience
        <span className="flex-1 h-px bg-[#1d3461] ml-4" />
      </h2>

      <div className="flex flex-col md:flex-row gap-0 md:gap-8">
        {/* Tab list */}
        <ul className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-[#1d3461] shrink-0 mb-6 md:mb-0">
          {experiences.map((e, i) => (
            <li key={e.company}>
              <button
                onClick={() => setActive(i)}
                className={`px-5 py-3 text-sm font-mono whitespace-nowrap text-left w-full transition border-b-2 md:border-b-0 md:border-l-2 -mb-px md:-ml-px ${
                  active === i
                    ? "border-[#64ffda] text-[#64ffda] bg-[#64ffda]/5"
                    : "border-transparent text-[#8892b0] hover:text-[#64ffda] hover:bg-[#64ffda]/5"
                }`}
              >
                {e.company.split(" ")[0]}
              </button>
            </li>
          ))}
        </ul>

        {/* Tab content */}
        <div className="flex-1 min-h-[280px]">
          <h3 className="text-xl font-semibold text-[#ccd6f6]">
            {exp.role}{" "}
            <span className="text-[#64ffda]">@ {exp.company.split("(")[0].trim()}</span>
          </h3>
          <p className="text-[#8892b0] font-mono text-sm mt-1 mb-5">{exp.period}</p>
          <ul className="space-y-3">
            {exp.bullets.map((b, i) => (
              <li key={i} className="flex gap-3 text-[#8892b0] leading-relaxed">
                <span className="text-[#64ffda] mt-1 shrink-0">▹</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

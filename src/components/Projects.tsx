import { projects } from "@/data/resume";

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <h2 className="flex items-center gap-3 text-2xl font-bold text-[#ccd6f6] mb-10">
        <span className="text-[#64ffda] font-mono text-xl">03.</span>
        Projects
        <span className="flex-1 h-px bg-[#1d3461] ml-4" />
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <div
            key={p.title}
            className="bg-[#112240] border border-[#1d3461] rounded-lg p-6 flex flex-col gap-4 hover:border-[#64ffda]/40 hover:-translate-y-1 transition-all duration-200 group"
          >
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[#64ffda] font-mono text-xs mb-1">{p.client}</p>
                <h3 className="text-lg font-semibold text-[#ccd6f6] group-hover:text-[#64ffda] transition">
                  {p.title}
                </h3>
              </div>
              <span className="text-3xl opacity-20 font-bold text-[#64ffda]">0{i + 1}</span>
            </div>

            {/* Highlight badge */}
            <span className="self-start bg-[#64ffda]/10 text-[#64ffda] text-xs font-mono px-3 py-1 rounded-full border border-[#64ffda]/20">
              {p.highlight}
            </span>

            {/* Description */}
            <p className="text-[#8892b0] text-sm leading-relaxed flex-1">{p.description}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-[#1d3461]">
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[#8892b0] font-mono text-xs hover:text-[#64ffda] transition"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

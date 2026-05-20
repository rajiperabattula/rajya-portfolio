import { skills, achievements } from "@/data/resume";

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <h2 className="flex items-center gap-3 text-2xl font-bold text-[#ccd6f6] mb-10">
        <span className="text-[#64ffda] font-mono text-xl">04.</span>
        Skills
        <span className="flex-1 h-px bg-[#1d3461] ml-4" />
      </h2>

      {/* Achievement metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {achievements.map((a) => (
          <div
            key={a.label}
            className="bg-[#112240] border border-[#1d3461] rounded-lg p-5 text-center hover:border-[#64ffda]/40 transition"
          >
            <div className="text-3xl font-bold text-[#64ffda]">{a.metric}</div>
            <div className="text-xs text-[#8892b0] font-mono mt-2 leading-snug">{a.label}</div>
          </div>
        ))}
      </div>

      {/* Skill groups */}
      <div className="grid md:grid-cols-2 gap-6">
        {skills.map((group) => (
          <div key={group.category} className="bg-[#112240] border border-[#1d3461] rounded-lg p-6">
            <h3 className="text-[#ccd6f6] font-semibold mb-4 text-sm tracking-wide uppercase">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="bg-[#0a192f] border border-[#1d3461] text-[#8892b0] hover:border-[#64ffda]/50 hover:text-[#64ffda] text-xs font-mono px-3 py-1.5 rounded transition"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import { personal } from "@/data/resume";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center pt-16"
    >
      <p className="text-[#64ffda] font-mono text-sm mb-5 tracking-wider">
        Hi, my name is
      </p>

      <h1 className="text-5xl md:text-7xl font-bold text-[#ccd6f6] leading-tight">
        {personal.name}
      </h1>

      <h2 className="text-4xl md:text-6xl font-bold text-[#8892b0] mt-3 leading-tight">
        I build enterprise UX that scales.
      </h2>

      <p className="mt-6 max-w-xl text-[#8892b0] text-lg leading-relaxed">
        {personal.summary}
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="#projects"
          className="border border-[#64ffda] text-[#64ffda] font-mono px-7 py-4 rounded hover:bg-[#64ffda]/10 transition text-sm"
        >
          View My Work
        </a>
        <a
          href="#contact"
          className="bg-[#64ffda] text-[#0a192f] font-mono font-semibold px-7 py-4 rounded hover:bg-[#4db8a0] transition text-sm"
        >
          Get In Touch
        </a>
      </div>

      {/* Stats row */}
      <div className="mt-16 flex flex-wrap gap-8">
        {[
          { val: "6+", label: "Years Experience" },
          { val: "3", label: "Enterprise Clients" },
          { val: "100+", label: "Code Reviews Led" },
          { val: "40%", label: "Avg. Performance Gain" },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-3xl font-bold text-[#64ffda]">{s.val}</div>
            <div className="text-xs text-[#8892b0] font-mono mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

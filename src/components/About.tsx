import { personal } from "@/data/resume";

export default function About() {
  return (
    <section id="about" className="py-24">
      <h2 className="flex items-center gap-3 text-2xl font-bold text-[#ccd6f6] mb-10">
        <span className="text-[#64ffda] font-mono text-xl">01.</span>
        About Me
        <span className="flex-1 h-px bg-[#1d3461] ml-4" />
      </h2>

      <div className="grid md:grid-cols-3 gap-12 items-start">
        <div className="md:col-span-2 space-y-4 text-[#8892b0] leading-relaxed">
          <p>
            I&apos;m a Senior Frontend Engineer based in{" "}
            <span className="text-[#64ffda]">Toronto, ON</span>, with 6 years of
            experience building enterprise-scale digital products for companies
            like <span className="text-[#ccd6f6] font-medium">Microsoft</span>,{" "}
            <span className="text-[#ccd6f6] font-medium">Mailchimp (Intuit)</span>, and{" "}
            <span className="text-[#ccd6f6] font-medium">American Express</span>.
          </p>
          <p>
            I sit at the intersection of engineering and design — I can translate
            a Figma mockup into a pixel-perfect, accessible, performant interface,
            and then architect the component system it lives in. I care deeply
            about <span className="text-[#ccd6f6]">WCAG accessibility</span>,{" "}
            <span className="text-[#ccd6f6]">Core Web Vitals</span>, and
            shipping UX that actually moves business metrics.
          </p>
          <p>
            Lately I&apos;ve been at the frontier of{" "}
            <span className="text-[#64ffda]">GenAI-enabled UX</span> — building
            LLM-powered interfaces, RAG-based content workflows, and
            prompt-driven experiences using Cursor and GitHub Copilot in
            production.
          </p>
          <p>
            When I&apos;m not shipping features, I mentor engineers, lead code
            reviews, and author technical specs that cut cross-team rework.
          </p>
        </div>

        {/* Contact card */}
        <div className="bg-[#112240] rounded-lg p-6 space-y-4 border border-[#1d3461]">
          <h3 className="text-[#ccd6f6] font-semibold mb-2">Connect</h3>
          {[
            { label: "📍 Location", val: personal.location },
            { label: "✉️ Email", val: personal.email, href: `mailto:${personal.email}` },
            { label: "💼 LinkedIn", val: "rajyalakshmisivap", href: personal.linkedin },
            { label: "🐙 GitHub", val: "rajiperabattula", href: personal.github },
          ].map((item) => (
            <div key={item.label}>
              <p className="text-xs text-[#8892b0] font-mono">{item.label}</p>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#64ffda] hover:underline"
                >
                  {item.val}
                </a>
              ) : (
                <p className="text-sm text-[#ccd6f6]">{item.val}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

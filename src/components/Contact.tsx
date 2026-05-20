import { personal } from "@/data/resume";

export default function Contact() {
  return (
    <section id="contact" className="py-24 text-center">
      <p className="text-[#64ffda] font-mono text-sm mb-4 tracking-wider">05. What&apos;s Next?</p>
      <h2 className="text-4xl md:text-5xl font-bold text-[#ccd6f6] mb-6">Get In Touch</h2>
      <p className="text-[#8892b0] max-w-lg mx-auto leading-relaxed mb-10">
        I&apos;m currently open to Senior Frontend / UI Engineer opportunities in Toronto or
        remote-Canada. Whether you have a role in mind, a project to discuss, or just want
        to connect — my inbox is open.
      </p>

      <a
        href={`mailto:${personal.email}`}
        className="inline-block border border-[#64ffda] text-[#64ffda] font-mono px-10 py-4 rounded hover:bg-[#64ffda]/10 transition text-sm"
      >
        Say Hello
      </a>

      <div className="flex justify-center gap-8 mt-12">
        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#8892b0] hover:text-[#64ffda] transition font-mono text-sm"
        >
          GitHub
        </a>
        <a
          href={personal.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#8892b0] hover:text-[#64ffda] transition font-mono text-sm"
        >
          LinkedIn
        </a>
        <a
          href={`mailto:${personal.email}`}
          className="text-[#8892b0] hover:text-[#64ffda] transition font-mono text-sm"
        >
          Email
        </a>
      </div>

      <p className="mt-16 text-[#8892b0] font-mono text-xs">
        Designed &amp; Built by Rajya Lakshmi Siva P
      </p>
    </section>
  );
}

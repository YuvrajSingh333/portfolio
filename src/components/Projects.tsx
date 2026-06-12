import { ArrowUpRight } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Meta ADs & Lead Generation",
      role: "Performance Marketing",
      desc: "Running high-converting Meta campaigns to generate highly qualified leads and scale your business.",
      tags: ["Facebook Ads", "Instagram Ads", "Lead Gen"]
    },
    {
      title: "Website Development",
      role: "Digital Presence",
      desc: "Creating fast, responsive, and conversion-optimized websites that serve as the foundation of your online business.",
      tags: ["Web Design", "Development", "UI/UX"]
    },
    {
      title: "Social Media Optimisation",
      role: "Brand Building",
      desc: "Brand Strategy, Building Online Presence, and Content Creation tailored specifically for your brand.",
      tags: ["Content Creation", "Brand Strategy", "Engagement"]
    },
    {
      title: "Building Sales Funnels",
      role: "Conversion Architecture",
      desc: "Designing and building advanced sales funnels so you can convert your digital presence into money.",
      tags: ["Sales Funnel", "CRO", "Automation"]
    }
  ];

  return (
    <section className="relative w-full bg-[#121212] py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Expertise</h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((proj, i) => (
            <div 
              key={i} 
              className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 p-8 backdrop-blur-md transition-all duration-500 hover:bg-white/10 hover:-translate-y-2 hover:border-white/20"
            >
              {/* Subtle hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="flex justify-between items-start mb-12">
                <div>
                  <p className="text-sm text-gray-400 font-medium tracking-wider uppercase mb-2">
                    {proj.role}
                  </p>
                  <h3 className="text-2xl font-semibold text-white">
                    {proj.title}
                  </h3>
                </div>
                <div className="p-3 rounded-full bg-white/5 text-white group-hover:bg-white group-hover:text-black transition-colors duration-300">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>

              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                {proj.desc}
              </p>

              <div className="flex flex-wrap gap-3">
                {proj.tags.map((tag, j) => (
                  <span 
                    key={j} 
                    className="px-4 py-1.5 rounded-full bg-black/40 border border-white/5 text-sm text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

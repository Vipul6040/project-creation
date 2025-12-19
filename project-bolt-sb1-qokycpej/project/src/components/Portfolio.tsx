import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio showcasing UI/UX design and frontend development projects with modern design principles.',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600',
    link: '#',
  },
  {
    title: 'UI/UX Design System',
    description: 'Comprehensive design system featuring reusable components and design guidelines for scalable applications.',
    tags: ['Figma', 'Design System', 'Component Library'],
    image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=600',
    link: '#',
  },
  {
    title: 'Full Stack Web Application',
    description: 'End-to-end web application with responsive design, optimized performance, and modern tech stack.',
    tags: ['React', 'Node.js', 'Database'],
    image: 'https://images.pexels.com/photos/3348881/pexels-photo-3348881.jpeg?auto=compress&cs=tinysrgb&w=600',
    link: '#',
  },
];

export default function Portfolio() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            My Work
          </h2>
          <p className="text-lg text-slate-600">Featured projects and case studies</p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-slate-50 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-slate-200"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-400 to-cyan-400">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300"></div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs font-medium px-3 py-1 bg-blue-100 text-blue-700 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-cyan-600 transition-colors duration-300"
                >
                  View Project
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Explore My Complete Portfolio</h3>
          <p className="text-slate-300 mb-8 text-lg max-w-2xl mx-auto leading-relaxed">
            Check out my full collection of projects, case studies, and work samples showcasing my expertise in UI/UX design and frontend development.
          </p>
          <a
            href="https://vipuls-portfolio.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg font-semibold hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
          >
            <span>Visit Full Portfolio</span>
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
              15+
            </div>
            <p className="text-slate-600 font-semibold">Projects Completed</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
              50+
            </div>
            <p className="text-slate-600 font-semibold">Happy Clients</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
              3+
            </div>
            <p className="text-slate-600 font-semibold">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}

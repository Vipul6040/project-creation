import { FileCode, Palette as PaletteIcon, Code, Network } from 'lucide-react';

const technologies = [
  {
    icon: FileCode,
    name: 'HTML',
    description: 'Semantic markup for structured, accessible content',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: PaletteIcon,
    name: 'CSS',
    description: 'Modern styling with responsive design principles',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Code,
    name: 'JavaScript',
    description: 'Dynamic functionality and interactive experiences',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Network,
    name: 'DSA',
    description: 'Efficient algorithms and data structures',
    color: 'from-green-500 to-emerald-500',
  },
];

export default function FrontendSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Frontend Development
          </h2>
          <p className="text-xl text-slate-600 mb-6">Based on Figma designs</p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-600 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div
                key={index}
                className="group relative bg-white p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 border border-slate-200 overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${tech.color}`}></div>

                <div className={`w-14 h-14 bg-gradient-to-br ${tech.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-2">{tech.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{tech.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl p-10 shadow-xl border border-slate-200">
          <h3 className="text-3xl font-bold text-slate-900 mb-8 text-center">Our Development Process</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Design Translation</h4>
              <p className="text-slate-600">Converting Figma designs into pixel-perfect code</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Responsive Implementation</h4>
              <p className="text-slate-600">Ensuring seamless experience across all devices</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Performance Optimization</h4>
              <p className="text-slate-600">Delivering fast, efficient web applications</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Pen, Layout, Lightbulb } from 'lucide-react';

const fundamentals = [
  {
    icon: Pen,
    title: 'Wireframing for a given product',
    description: 'Creating low-fidelity wireframes to map out user flows and establish the foundational structure of your product.',
  },
  {
    icon: Layout,
    title: 'Designing the UI in Figma based on wireframes',
    description: 'Transforming wireframes into high-fidelity designs with attention to visual hierarchy, typography, and color theory.',
  },
  {
    icon: Lightbulb,
    title: 'Applying UX principles',
    description: 'Implementing user-centered design principles to create intuitive, accessible, and delightful experiences.',
  },
];

export default function UIUXSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            UI/UX Fundamentals
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {fundamentals.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative p-8 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-2xl transition-all duration-300 border border-slate-200"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight">
                  {item.title}
                </h3>

                <p className="text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 p-8 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">Ready to elevate your design?</h3>
              <p className="text-slate-300">Let's create something amazing together</p>
            </div>
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg font-semibold hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 whitespace-nowrap">
              Start Your Project
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

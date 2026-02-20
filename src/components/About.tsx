import { Code2, Palette, Rocket, Zap } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient React applications with best practices',
    },
    {
      icon: Palette,
      title: 'Modern Design',
      description: 'Creating beautiful, responsive interfaces using JSX and modern CSS frameworks',
    },
    {
      icon: Rocket,
      title: 'Fast Development',
      description: 'Rapid prototyping and development with component-based architecture',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimizing applications for speed and smooth user experiences',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-semibold text-sm uppercase tracking-wider">About Me</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
              Passionate About Building
              <span className="text-blue-500"> Amazing Web Experiences</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              With 3 years of hands-on experience in React development, I specialize in creating
              dynamic, user-friendly web applications that solve real-world problems
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="group p-6 bg-gradient-to-br from-slate-50 to-blue-50/50 rounded-xl hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-blue-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-blue-500/30">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 md:p-12 text-white shadow-2xl">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-3xl font-bold mb-6">My Journey</h3>
              <div className="space-y-4 text-gray-300 leading-relaxed text-lg">
                <p>
                  Over the past 3 years, I've been dedicated to mastering React and the modern JavaScript ecosystem.
                  My journey has taken me through building diverse projects, from small business websites to
                  complex web applications.
                </p>
                <p>
                  I'm passionate about staying up-to-date with the latest web technologies and best practices.
                  Whether it's state management, hooks, component patterns, or performance optimization,
                  I love diving deep into what makes React applications truly exceptional.
                </p>
                <p className="text-blue-400 font-semibold">
                  My goal is to create web experiences that are not just functional, but delightful to use.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

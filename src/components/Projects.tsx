import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
     {
      title: 'E-Commerce Redux-Toolkit',
      description: 'A modern, responsive website for a technology company showcasing their Products. Built with React and modern design principles.',
      image: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['TypeScript', 'JSX', 'Tailwinds Css', 'Responsive Design'],
      liveUrl: 'https://e-commerce-redux-app.vercel.app/',
      githubUrl: '#',
    },{
      title: 'TeckblueHost Tech',
      description: 'A modern, responsive website for a technology company showcasing their services, portfolio, and client testimonials. Built with React and modern design principles.',
      image: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'JSX', 'Bootstrap', 'Responsive Design'],
      liveUrl: 'https://teckbluehost.netlify.app/',
      githubUrl: '#',
    },
    {
      title: 'Notion Blogs',
      description: 'A modern, responsive website for a technology company showcasing their services, portfolio, and client testimonials. Built with React and modern design principles.',
      image: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['Notion API','React','Node-js', 'JSX', 'Tailwind CSS', 'Responsive Design'],
      liveUrl: 'https://domain12345.netlify.app/',
      githubUrl: '#',
    },
    {
      title: 'Notion Blogs',
      description: 'A modern, responsive website for a technology company showcasing their services, portfolio, and client testimonials. Built with React and modern design principles.',
      image: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['Notion API','React', 'JSX','Node-js', 'Tailwind CSS', 'Responsive Design'],
      liveUrl: 'https://domain121.netlify.app/',
      githubUrl: '#',
    },
    {
      title: 'Weenggs Technology Website',
      description: 'A modern, responsive website for a technology company showcasing their services, portfolio, and client testimonials. Built with Astro-js and modern design principles.',
      image: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['Astro-JS','React', 'JSX', 'Tailwind CSS', 'Responsive Design'],
      liveUrl: 'https://astro-weenggs-demo.vercel.app/',
      githubUrl: '#',
    },
    {
      title: 'Truck Dekho Clone',
      description: 'A modern, responsive website for a technology company showcasing their services, portfolio, and client testimonials. Built with Next and modern design principles.',
      image: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['Next-JS 14', 'JSX', 'Tailwind CSS', 'Responsive Design'],
      liveUrl: 'https://crm-two-olive.vercel.app/',
      githubUrl: '#',
    },


  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-semibold text-sm uppercase tracking-wider">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A selection of projects that showcase my expertise in React development
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 hover:-translate-y-2"
              >
                <div className="relative overflow-hidden h-48 bg-gradient-to-br from-blue-50 to-cyan-50">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-300 font-medium"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                    {project.githubUrl !== '#' && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-300"
                        aria-label="GitHub"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

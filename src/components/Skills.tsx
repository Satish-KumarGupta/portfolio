export default function Skills() {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: [
        { name: 'React', level: 95 },
        { name: 'JavaScript (ES6+)', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'HTML5 & CSS3', level: 95 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Redux/Context API', level: 85 },
      ],
    },
    {
      category: 'Tools & Others',
      skills: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'Vite/Webpack', level: 85 },
        { name: 'REST APIs', level: 90 },
        { name: 'Responsive Design', level: 95 },
        { name: 'npm/yarn', level: 90 },
        { name: 'JSX', level: 95 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-semibold text-sm uppercase tracking-wider">Skills</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
              Technologies I Work With
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A comprehensive toolkit built over 3 years of professional development
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {skillCategories.map((category, catIndex) => (
              <div key={catIndex} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-blue-500">
                  {category.category}
                </h3>
                <div className="space-y-6">
                  {category.skills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-gray-800">{skill.name}</span>
                        <span className="text-blue-500 font-bold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full rounded-full transition-all duration-1000 ease-out shadow-sm"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Additional Expertise</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {[
                'Responsive Design',
                'Component Architecture',
                'State Management',
                'React Hooks',
                'Performance Optimization',
                'Cross-browser Compatibility',
                'UI/UX Implementation',
                'Agile Development',
                'Version Control',
                'Code Review',
                'Testing & Debugging',
                'API Integration',
              ].map((skill, index) => (
                <span
                  key={index}
                  className="px-5 py-2 bg-gradient-to-r from-blue-50 to-cyan-50 text-gray-700 rounded-full font-medium border border-blue-200 hover:border-blue-400 hover:shadow-md transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

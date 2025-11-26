import { BookOpen, Users, Briefcase, TrendingUp, ArrowRight } from 'lucide-react';

const defaultPrograms = [
  {
    title: 'Skills Development',
    description: 'Comprehensive training programs in technology, business, and vocational skills to enhance employability and entrepreneurship.',
    icon: BookOpen,
    category: 'skills',
  },
  {
    title: 'Mentorship Program',
    description: 'Connect with experienced professionals who provide guidance, support, and career advice to help you achieve your goals.',
    icon: Users,
    category: 'mentorship',
  },
  {
    title: 'Entrepreneurship Support',
    description: 'From business planning to funding access, we provide comprehensive support for aspiring and existing entrepreneurs.',
    icon: Briefcase,
    category: 'entrepreneurship',
  },
  {
    title: 'Leadership Training',
    description: 'Develop leadership capabilities and advocacy skills to drive change in your community and beyond.',
    icon: TrendingUp,
    category: 'leadership',
  },
];

const iconMap: Record<string, typeof BookOpen> = {
  skills: BookOpen,
  mentorship: Users,
  entrepreneurship: Briefcase,
  leadership: TrendingUp,
};

export default function Programs() {
  const displayPrograms = defaultPrograms;

  return (
    <section id="programs" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Programs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive range of programs designed to empower women and youth across Africa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {displayPrograms.map((program, index) => {
              const Icon = 'category' in program ? iconMap[program.category] || BookOpen : program.icon;
              const title = 'title' in program ? program.title : program.title;
              const description = 'description' in program ? program.description : program.description;

              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
                  <p className="text-gray-700 mb-6 leading-relaxed">{description}</p>
                  <a
                    href="#get-involved"
                    className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </div>
              );
            })}
        </div>

        <div className="text-center mt-12">
          <a
            href="#get-involved"
            className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition-all transform hover:scale-105"
          >
            Apply for a Program
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

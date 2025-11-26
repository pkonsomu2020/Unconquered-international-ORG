import { BookOpen, Users, Briefcase, TrendingUp, Code, Palette, Wrench, Megaphone } from 'lucide-react';

const programs = [
  {
    title: 'Skills Development',
    description: 'Comprehensive training programs in technology, business, and vocational skills to enhance employability and entrepreneurship.',
    icon: BookOpen,
    details: [
      'Digital literacy and computer skills',
      'Business management and financial literacy',
      'Vocational training in various trades',
      'Soft skills and professional development',
    ],
    duration: '3-6 months',
    participants: '2,500+ trained',
  },
  {
    title: 'Mentorship Program',
    description: 'Connect with experienced professionals who provide guidance, support, and career advice to help you achieve your goals.',
    icon: Users,
    details: [
      'One-on-one mentorship matching',
      'Group mentoring sessions',
      'Industry-specific guidance',
      'Career development planning',
    ],
    duration: '6-12 months',
    participants: '1,800+ mentees',
  },
  {
    title: 'Entrepreneurship Support',
    description: 'From business planning to funding access, we provide comprehensive support for aspiring and existing entrepreneurs.',
    icon: Briefcase,
    details: [
      'Business plan development',
      'Access to microfinance and grants',
      'Market research and strategy',
      'Networking and partnership opportunities',
    ],
    duration: 'Ongoing',
    participants: '1,200+ businesses supported',
  },
  {
    title: 'Leadership Training',
    description: 'Develop leadership capabilities and advocacy skills to drive change in your community and beyond.',
    icon: TrendingUp,
    details: [
      'Leadership fundamentals',
      'Public speaking and communication',
      'Community organizing',
      'Advocacy and policy engagement',
    ],
    duration: '4 months',
    participants: '900+ leaders trained',
  },
  {
    title: 'Tech Skills Academy',
    description: 'Learn in-demand technology skills including web development, data analysis, and digital marketing.',
    icon: Code,
    details: [
      'Web development (HTML, CSS, JavaScript)',
      'Data analysis and visualization',
      'Digital marketing and SEO',
      'Mobile app development basics',
    ],
    duration: '6 months',
    participants: '1,500+ graduates',
  },
  {
    title: 'Creative Arts Program',
    description: 'Unlock your creative potential through training in design, media production, and creative entrepreneurship.',
    icon: Palette,
    details: [
      'Graphic design and branding',
      'Photography and videography',
      'Content creation for social media',
      'Creative business development',
    ],
    duration: '4 months',
    participants: '600+ creatives',
  },
  {
    title: 'Vocational Training',
    description: 'Hands-on training in practical trades that lead to immediate employment or business opportunities.',
    icon: Wrench,
    details: [
      'Tailoring and fashion design',
      'Catering and hospitality',
      'Beauty and cosmetology',
      'Agriculture and agribusiness',
    ],
    duration: '3-6 months',
    participants: '2,000+ certified',
  },
  {
    title: 'Advocacy & Empowerment',
    description: 'Build confidence, understand your rights, and become an advocate for yourself and your community.',
    icon: Megaphone,
    details: [
      'Women\'s rights and gender equality',
      'Health and wellness education',
      'Financial independence',
      'Community leadership',
    ],
    duration: '2-3 months',
    participants: '3,500+ empowered',
  },
];

export default function ProgramsPage() {
  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Programs</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Comprehensive programs designed to empower women and youth with the skills, knowledge, and support they need to succeed.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((program, index) => {
              const Icon = program.icon;
              return (
                <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
                  <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{program.title}</h3>
                  <p className="text-gray-700 mb-6 leading-relaxed">{program.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">What You'll Learn:</h4>
                    <ul className="space-y-2">
                      {program.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          <span className="text-gray-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-between items-center pt-6 border-t border-gray-200">
                    <div>
                      <div className="text-sm text-gray-600">Duration</div>
                      <div className="font-semibold text-gray-900">{program.duration}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Impact</div>
                      <div className="font-semibold text-gray-900">{program.participants}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of women and youth who have transformed their lives through our programs.
          </p>
          <a
            href="/get-involved"
            className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition-all transform hover:scale-105"
          >
            Apply Now
          </a>
        </div>
      </section>
    </div>
  );
}

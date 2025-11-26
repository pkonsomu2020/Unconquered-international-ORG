import GetInvolved from '../components/GetInvolved';
import { Heart, Users, Handshake, DollarSign, Calendar, MessageCircle } from 'lucide-react';

const opportunities = [
  {
    icon: Heart,
    title: 'Volunteer',
    description: 'Share your skills and time to directly impact lives. Join our community of dedicated volunteers.',
    ways: [
      'Program facilitation and training',
      'Mentorship and coaching',
      'Event organization and support',
      'Content creation and communications',
    ],
  },
  {
    icon: Users,
    title: 'Become a Mentor',
    description: 'Guide and inspire the next generation of leaders through one-on-one mentorship.',
    ways: [
      'Career guidance and advice',
      'Business mentorship',
      'Technical skills coaching',
      'Personal development support',
    ],
  },
  {
    icon: Handshake,
    title: 'Partner With Us',
    description: 'Collaborate with us to expand our reach and create sustainable impact together.',
    ways: [
      'Corporate partnerships',
      'Educational institutions',
      'NGO collaborations',
      'Government partnerships',
    ],
  },
  {
    icon: DollarSign,
    title: 'Sponsor a Program',
    description: 'Fund specific programs or initiatives that align with your values and goals.',
    ways: [
      'Skills training sponsorship',
      'Scholarship programs',
      'Equipment and resources',
      'Infrastructure development',
    ],
  },
  {
    icon: Calendar,
    title: 'Attend Our Events',
    description: 'Join our workshops, seminars, and community events to learn and network.',
    ways: [
      'Annual fundraising gala',
      'Skills workshops',
      'Networking events',
      'Community celebrations',
    ],
  },
  {
    icon: MessageCircle,
    title: 'Spread the Word',
    description: 'Help us reach more people by sharing our mission and impact stories.',
    ways: [
      'Social media advocacy',
      'Community outreach',
      'Referrals and recommendations',
      'Testimonials and reviews',
    ],
  },
];

export default function GetInvolvedPage() {
  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Get Involved</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            There are many ways to support our mission and make a difference in the lives of women and youth across Africa.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Ways to Get Involved</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {opportunities.map((opportunity, index) => {
              const Icon = opportunity.icon;
              return (
                <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
                  <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{opportunity.title}</h3>
                  <p className="text-gray-700 mb-6 leading-relaxed">{opportunity.description}</p>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Opportunities:</h4>
                    <ul className="space-y-2">
                      {opportunity.ways.map((way, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          <span className="text-gray-700 text-sm">{way}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Get Involved?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              When you join us, you become part of a movement that's transforming lives across Africa.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="text-5xl font-bold text-blue-600 mb-4">10,000+</div>
              <p className="text-gray-700">Lives you'll help transform</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="text-5xl font-bold text-blue-600 mb-4">15+</div>
              <p className="text-gray-700">Countries where your impact reaches</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="text-5xl font-bold text-blue-600 mb-4">100%</div>
              <p className="text-gray-700">Of your contribution goes to programs</p>
            </div>
          </div>
        </div>
      </section>

      <GetInvolved />
    </div>
  );
}

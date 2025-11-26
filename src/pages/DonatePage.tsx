import Donate from '../components/Donate';
import { Heart, Users, BookOpen, Briefcase, DollarSign, TrendingUp } from 'lucide-react';

const impactLevels = [
  {
    amount: '$25',
    title: 'Supporter',
    description: 'Provides training materials for one participant',
    icon: BookOpen,
  },
  {
    amount: '$100',
    title: 'Advocate',
    description: 'Sponsors one month of mentorship for a young entrepreneur',
    icon: Users,
  },
  {
    amount: '$500',
    title: 'Champion',
    description: 'Funds a complete skills training program for one person',
    icon: Briefcase,
  },
  {
    amount: '$1,000',
    title: 'Transformer',
    description: 'Supports an entire cohort of 20 participants',
    icon: TrendingUp,
  },
];

const donationUses = [
  {
    percentage: '70%',
    category: 'Programs',
    description: 'Direct program delivery, training, and participant support',
  },
  {
    percentage: '20%',
    category: 'Operations',
    description: 'Staff, facilities, and program infrastructure',
  },
  {
    percentage: '10%',
    category: 'Growth',
    description: 'Expansion to new communities and program development',
  },
];

export default function DonatePage() {
  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="h-16 w-16 text-white mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Make a Difference Today</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Your donation directly transforms lives. Every contribution helps us empower more women and youth across Africa.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Your Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {impactLevels.map((level, index) => {
              const Icon = level.icon;
              return (
                <div key={index} className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-xl transition-shadow">
                  <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">{level.amount}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{level.title}</h3>
                  <p className="text-gray-700">{level.description}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-gray-50 p-12 rounded-2xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">How Your Donation is Used</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {donationUses.map((use, index) => (
                <div key={index} className="text-center">
                  <div className="text-5xl font-bold text-blue-600 mb-4">{use.percentage}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{use.category}</h3>
                  <p className="text-gray-700">{use.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <p className="text-gray-600 italic">
                We are committed to transparency and ensuring every dollar makes maximum impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Why Donate to Unconquered?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <DollarSign className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Proven Impact</h3>
              <p className="text-gray-700 leading-relaxed">
                Over 10,000 lives transformed, 1,200+ businesses started, and 85% employment rate among our graduates. Your donation creates real, measurable change.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <Users className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Direct Support</h3>
              <p className="text-gray-700 leading-relaxed">
                70% of every donation goes directly to program delivery. We minimize overhead to maximize impact for the communities we serve.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <TrendingUp className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sustainable Change</h3>
              <p className="text-gray-700 leading-relaxed">
                We don't just provide handouts. We equip people with skills and knowledge that create lasting economic independence and community development.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <Heart className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Transparent Operations</h3>
              <p className="text-gray-700 leading-relaxed">
                Annual reports, regular updates, and clear communication about how your donation is used. We believe in accountability to our donors.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Donate />

      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Other Ways to Give</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div>
              <h3 className="text-xl font-bold mb-3">Corporate Matching</h3>
              <p className="text-gray-300">Many employers match charitable donations. Check if your company participates.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Legacy Giving</h3>
              <p className="text-gray-300">Include us in your will or estate planning to create lasting impact.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">In-Kind Donations</h3>
              <p className="text-gray-300">Donate equipment, materials, or professional services.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

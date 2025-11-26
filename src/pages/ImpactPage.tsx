import { Quote, TrendingUp, Users, Award } from 'lucide-react';

const stories = [
  {
    name: 'Amara Johnson',
    location: 'Lagos, Nigeria',
    story: 'Through the entrepreneurship program, I learned how to turn my passion for fashion into a thriving business. Today, I employ 12 people and export my designs across West Africa. The mentorship and business training gave me the confidence to dream bigger.',
    image: 'https://images.pexels.com/photos/3754208/pexels-photo-3754208.jpeg?auto=compress&cs=tinysrgb&w=600',
    program: 'Entrepreneurship Support',
    achievement: 'Built a fashion business with 12 employees',
  },
  {
    name: 'Grace Mwangi',
    location: 'Nairobi, Kenya',
    story: 'The skills development program gave me the technical training I needed to become a software developer. I now work remotely for an international tech company and earn enough to support my family and give back to my community.',
    image: 'https://images.pexels.com/photos/3760514/pexels-photo-3760514.jpeg?auto=compress&cs=tinysrgb&w=600',
    program: 'Tech Skills Academy',
    achievement: 'Software Developer at international company',
  },
  {
    name: 'Fatima Abdul',
    location: 'Accra, Ghana',
    story: 'With mentorship and support, I launched my agricultural cooperative that now serves over 200 farmers in my community, improving food security and incomes. The leadership training helped me organize and inspire others.',
    image: 'https://images.pexels.com/photos/5845852/pexels-photo-5845852.jpeg?auto=compress&cs=tinysrgb&w=600',
    program: 'Leadership Training',
    achievement: 'Founded cooperative serving 200+ farmers',
  },
  {
    name: 'Zainab Osman',
    location: 'Kampala, Uganda',
    story: 'I started with nothing but a dream. The vocational training in tailoring changed my life. Now I run my own boutique, train other young women, and my children are in school. This program gave me hope and a future.',
    image: 'https://images.pexels.com/photos/3768894/pexels-photo-3768894.jpeg?auto=compress&cs=tinysrgb&w=600',
    program: 'Vocational Training',
    achievement: 'Owns boutique and trains other women',
  },
  {
    name: 'Thandiwe Moyo',
    location: 'Johannesburg, South Africa',
    story: 'The digital marketing skills I learned opened doors I never knew existed. I now manage social media for multiple businesses and have built a successful freelance career. The program taught me that I could work from anywhere.',
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=600',
    program: 'Tech Skills Academy',
    achievement: 'Successful digital marketing freelancer',
  },
  {
    name: 'Aisha Mohammed',
    location: 'Kano, Nigeria',
    story: 'Being part of the mentorship program connected me with a business leader who believed in my potential. With her guidance, I secured funding for my catering business. Today, I cater events across the city and employ 8 staff.',
    image: 'https://images.pexels.com/photos/3768146/pexels-photo-3768146.jpeg?auto=compress&cs=tinysrgb&w=600',
    program: 'Mentorship Program',
    achievement: 'Runs successful catering business',
  },
];

const metrics = [
  {
    icon: Users,
    value: '10,000+',
    label: 'Lives Transformed',
    description: 'Women and youth empowered across Africa',
  },
  {
    icon: TrendingUp,
    value: '85%',
    label: 'Employment Rate',
    description: 'Program graduates employed or self-employed',
  },
  {
    icon: Award,
    value: '1,200+',
    label: 'Businesses Started',
    description: 'New enterprises launched by our graduates',
  },
];

export default function ImpactPage() {
  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Impact</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Real stories from real people whose lives have been transformed through our programs.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-10 w-10 text-blue-600" />
                  </div>
                  <div className="text-5xl font-bold text-gray-900 mb-2">{metric.value}</div>
                  <div className="text-xl font-semibold text-gray-900 mb-2">{metric.label}</div>
                  <div className="text-gray-600">{metric.description}</div>
                </div>
              );
            })}
          </div>

          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Success Stories</h2>
          
          <div className="space-y-12">
            {stories.map((story, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } gap-8 items-center bg-gray-50 p-8 rounded-2xl`}
              >
                <div className="md:w-1/3">
                  <div className="relative h-80 rounded-xl overflow-hidden shadow-lg">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="md:w-2/3">
                  <Quote className="h-12 w-12 text-blue-600 mb-4" />
                  <p className="text-xl text-gray-700 mb-6 leading-relaxed italic">
                    "{story.story}"
                  </p>
                  <div className="mb-4">
                    <p className="text-2xl font-bold text-gray-900">{story.name}</p>
                    <p className="text-gray-600">{story.location}</p>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      {story.program}
                    </span>
                    <span className="bg-gray-200 text-gray-800 px-4 py-2 rounded-full text-sm font-semibold">
                      {story.achievement}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Be Part of Our Success Story</h2>
          <p className="text-xl text-gray-300 mb-8">
            Your support helps us reach more women and youth across Africa. Together, we can create lasting change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/donate"
              className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition-all transform hover:scale-105"
            >
              Donate Now
            </a>
            <a
              href="/get-involved"
              className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all"
            >
              Get Involved
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

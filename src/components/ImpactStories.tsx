import { Quote } from 'lucide-react';

const defaultStories = [
  {
    beneficiary_name: 'Amara Johnson',
    beneficiary_location: 'Lagos, Nigeria',
    story_content: 'Through the entrepreneurship program, I learned how to turn my passion for fashion into a thriving business. Today, I employ 12 people and export my designs across West Africa.',
    image_url: 'https://images.pexels.com/photos/3754208/pexels-photo-3754208.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    beneficiary_name: 'Grace Mwangi',
    beneficiary_location: 'Nairobi, Kenya',
    story_content: 'The skills development program gave me the technical training I needed to become a software developer. I now work remotely for an international tech company.',
    image_url: 'https://images.pexels.com/photos/3760514/pexels-photo-3760514.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    beneficiary_name: 'Fatima Abdul',
    beneficiary_location: 'Accra, Ghana',
    story_content: 'With mentorship and support, I launched my agricultural cooperative that now serves over 200 farmers in my community, improving food security and incomes.',
    image_url: 'https://images.pexels.com/photos/5845852/pexels-photo-5845852.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export default function ImpactStories() {
  const displayStories = defaultStories;

  return (
    <section id="impact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Impact Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real stories from real people whose lives have been transformed through our programs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displayStories.map((story, index) => (
              <div key={index} className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={story.image_url}
                    alt={story.beneficiary_name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <Quote className="h-8 w-8 text-blue-600 mb-4" />
                  <p className="text-gray-700 mb-6 leading-relaxed italic">
                    {story.story_content}
                  </p>
                  <div>
                    <p className="font-bold text-gray-900">{story.beneficiary_name}</p>
                    <p className="text-sm text-gray-600">{story.beneficiary_location}</p>
                  </div>
                </div>
              </div>
            ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Join Us in Creating More Success Stories
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Your support helps us reach more women and youth across Africa. Together, we can create lasting change.
          </p>
          <a
            href="#donate"
            className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all transform hover:scale-105"
          >
            Make a Difference Today
          </a>
        </div>
      </div>
    </section>
  );
}

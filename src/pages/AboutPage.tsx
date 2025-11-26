import { Target, Eye, Heart, Users, Award, Globe } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Unconquered International</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Transforming lives across Africa through empowerment, education, and opportunity.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                Founded with a vision to create lasting change, Unconquered International has been at the forefront of empowering women and youth across Africa for over a decade.
              </p>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                We believe that every individual has untapped potential waiting to be unleashed. Through our comprehensive programs, we provide the tools, resources, and support needed to transform dreams into reality.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our approach combines practical skills training, mentorship, entrepreneurship support, and community building to create sustainable impact that ripples through generations.
              </p>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-2xl shadow-lg">
              <Target className="h-16 w-16 text-blue-600 mb-6" />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                To empower women and youth across Africa with the skills, knowledge, and resources they need to build sustainable livelihoods, become leaders in their communities, and drive positive social change.
              </p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-lg">
              <Eye className="h-16 w-16 text-blue-600 mb-6" />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                A future where every woman and young person in Africa has equal access to opportunities, education, and resources to achieve their full potential and contribute to thriving, equitable communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Empowerment</h3>
              <p className="text-gray-700 leading-relaxed">
                We believe in unlocking potential and giving people the tools to take control of their futures.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Community</h3>
              <p className="text-gray-700 leading-relaxed">
                We foster strong, supportive networks that enable collective growth and shared success.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Excellence</h3>
              <p className="text-gray-700 leading-relaxed">
                We are committed to delivering high-quality programs that create measurable, lasting impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Globe className="h-16 w-16 text-white mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-6">Our Impact Across Africa</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From Lagos to Nairobi, Accra to Johannesburg, we're creating change in communities across the continent.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">10,000+</div>
              <div className="text-gray-400">Women Empowered</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">15+</div>
              <div className="text-gray-400">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-gray-400">Active Programs</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">5,000+</div>
              <div className="text-gray-400">Youth Trained</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

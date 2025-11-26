import { Target, Eye, Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Unconquered
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Unconquered is an international non-profit organization dedicated to transforming the lives of women and youth across Africa. Through innovative programs and strategic partnerships, we create pathways to economic empowerment, leadership development, and sustainable change.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Since our founding, we've worked tirelessly to break down barriers and create opportunities for those who need them most. Our approach combines hands-on training, mentorship, and access to resources that enable lasting transformation.
            </p>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/6647035/pexels-photo-6647035.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Empowerment Workshop"
              className="rounded-lg shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-blue-50 p-8 rounded-xl">
            <div className="bg-blue-600 w-14 h-14 rounded-full flex items-center justify-center mb-6">
              <Target className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To empower women and youth across Africa with skills, resources, and opportunities needed to achieve economic independence and become leaders in their communities.
            </p>
          </div>

          <div className="bg-blue-50 p-8 rounded-xl">
            <div className="bg-blue-600 w-14 h-14 rounded-full flex items-center justify-center mb-6">
              <Eye className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              A future where every woman and young person in Africa has access to education, economic opportunities, and the support needed to reach their full potential.
            </p>
          </div>

          <div className="bg-blue-50 p-8 rounded-xl">
            <div className="bg-blue-600 w-14 h-14 rounded-full flex items-center justify-center mb-6">
              <Heart className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h3>
            <p className="text-gray-700 leading-relaxed">
              Empowerment, integrity, collaboration, innovation, and sustainable impact guide everything we do. We believe in the power of community and collective action.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

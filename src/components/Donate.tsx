import { Heart, CreditCard, Smartphone, Globe } from 'lucide-react';

export default function Donate() {
  return (
    <section id="donate" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Heart className="h-16 w-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Support Our Mission
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your donation helps us empower more women and youth across Africa. Every contribution makes a real difference.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-blue-50 p-8 rounded-xl text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">$50</div>
            <p className="text-gray-700">Provides training materials for 5 participants</p>
          </div>

          <div className="bg-blue-50 p-8 rounded-xl text-center border-2 border-blue-600">
            <div className="text-4xl font-bold text-blue-600 mb-2">$100</div>
            <p className="text-gray-700">Supports one woman through a skills program</p>
          </div>

          <div className="bg-blue-50 p-8 rounded-xl text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">$500</div>
            <p className="text-gray-700">Funds a complete entrepreneurship workshop</p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Choose Your Payment Method
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <button className="flex flex-col items-center justify-center p-6 bg-white rounded-xl hover:shadow-lg transition-all border-2 border-transparent hover:border-blue-600">
              <CreditCard className="h-8 w-8 text-blue-600 mb-2" />
              <span className="font-medium text-gray-900">PayPal</span>
            </button>

            <button className="flex flex-col items-center justify-center p-6 bg-white rounded-xl hover:shadow-lg transition-all border-2 border-transparent hover:border-blue-600">
              <CreditCard className="h-8 w-8 text-blue-600 mb-2" />
              <span className="font-medium text-gray-900">Stripe</span>
            </button>

            <button className="flex flex-col items-center justify-center p-6 bg-white rounded-xl hover:shadow-lg transition-all border-2 border-transparent hover:border-blue-600">
              <Smartphone className="h-8 w-8 text-blue-600 mb-2" />
              <span className="font-medium text-gray-900">M-Pesa</span>
            </button>

            <button className="flex flex-col items-center justify-center p-6 bg-white rounded-xl hover:shadow-lg transition-all border-2 border-transparent hover:border-blue-600">
              <Globe className="h-8 w-8 text-blue-600 mb-2" />
              <span className="font-medium text-gray-900">Flutterwave</span>
            </button>
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-6">
              All donations are tax-deductible and secure. 100% of your donation goes directly to our programs.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition-all transform hover:scale-105"
            >
              Make a Donation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

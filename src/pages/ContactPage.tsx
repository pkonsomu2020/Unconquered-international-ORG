import Contact from '../components/Contact';
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const offices = [
  {
    city: 'Lagos, Nigeria',
    address: '123 Victoria Island, Lagos State',
    phone: '+234 123 456 7890',
    email: 'lagos@unconquered.org',
  },
  {
    city: 'Nairobi, Kenya',
    address: '456 Westlands Avenue, Nairobi',
    phone: '+254 123 456 789',
    email: 'nairobi@unconquered.org',
  },
  {
    city: 'Accra, Ghana',
    address: '789 Osu Oxford Street, Accra',
    phone: '+233 123 456 789',
    email: 'accra@unconquered.org',
  },
];

export default function ContactPage() {
  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Get in touch with us. We'd love to hear from you and answer any questions you may have.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Offices</h2>
              <div className="space-y-6">
                {offices.map((office, index) => (
                  <div key={index} className="bg-gray-50 p-6 rounded-xl">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{office.city}</h3>
                    <div className="space-y-3">
                      <div className="flex items-start">
                        <MapPin className="h-5 w-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{office.address}</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0" />
                        <a href={`tel:${office.phone}`} className="text-gray-700 hover:text-blue-600">
                          {office.phone}
                        </a>
                      </div>
                      <div className="flex items-center">
                        <Mail className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0" />
                        <a href={`mailto:${office.email}`} className="text-gray-700 hover:text-blue-600">
                          {office.email}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">General Information</h2>
              <div className="bg-gray-50 p-6 rounded-xl space-y-6">
                <div>
                  <div className="flex items-center mb-3">
                    <Clock className="h-5 w-5 text-blue-600 mr-3" />
                    <h3 className="font-bold text-gray-900">Office Hours</h3>
                  </div>
                  <p className="text-gray-700 ml-8">Monday - Friday: 9:00 AM - 5:00 PM</p>
                  <p className="text-gray-700 ml-8">Saturday: 10:00 AM - 2:00 PM</p>
                  <p className="text-gray-700 ml-8">Sunday: Closed</p>
                </div>

                <div>
                  <div className="flex items-center mb-3">
                    <Mail className="h-5 w-5 text-blue-600 mr-3" />
                    <h3 className="font-bold text-gray-900">General Inquiries</h3>
                  </div>
                  <p className="text-gray-700 ml-8">info@unconquered.org</p>
                </div>

                <div>
                  <div className="flex items-center mb-3">
                    <Phone className="h-5 w-5 text-blue-600 mr-3" />
                    <h3 className="font-bold text-gray-900">Partnerships</h3>
                  </div>
                  <p className="text-gray-700 ml-8">partnerships@unconquered.org</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 mb-3">Follow Us</h3>
                  <div className="flex gap-4 ml-8">
                    <a href="#" className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors">
                      <Facebook className="h-5 w-5" />
                    </a>
                    <a href="#" className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors">
                      <Twitter className="h-5 w-5" />
                    </a>
                    <a href="#" className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors">
                      <Instagram className="h-5 w-5" />
                    </a>
                    <a href="#" className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors">
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-gray-900 mb-2">How can I apply for a program?</h3>
                <p className="text-gray-700">Visit our Programs page and fill out the application form, or contact your nearest office for assistance.</p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Are your programs free?</h3>
                <p className="text-gray-700">Yes, most of our programs are offered free of charge thanks to our generous donors and partners.</p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">How can I volunteer?</h3>
                <p className="text-gray-700">Fill out the volunteer application form on our Get Involved page, and our team will contact you.</p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Do you accept donations?</h3>
                <p className="text-gray-700">Yes! Visit our Donate page to make a contribution and support our mission.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </div>
  );
}

import { FiPhoneCall, FiMail, FiMapPin, FiClock } from 'react-icons/fi';

export default function Contact() {
  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-sky-500 uppercase tracking-wider mb-2">Get In Touch</h2>
          <h1 className="text-4xl font-bold text-gray-900">Contact Us</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center text-sky-500 shrink-0"><FiMapPin className="text-xl" /></div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Hospital Location</h3>
                <p className="text-gray-600 text-sm">404 Nethajinagar,<br/>DINDIGUL District, TAMILNADU, USA</p>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center text-sky-500 shrink-0"><FiPhoneCall className="text-xl" /></div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Contact Numbers</h3>
                <p className="text-gray-600 text-sm mb-1">Emergency: 108-MEDICARE</p>
                <p className="text-gray-600 text-sm">Reception: +91 404 123 4567</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center text-sky-500 shrink-0"><FiMail className="text-xl" /></div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Email Address</h3>
                <p className="text-gray-600 text-sm">info@medicare.com</p>
                <p className="text-gray-600 text-sm">support@medicare.com</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input type="text" className="input-field" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input type="email" className="input-field" placeholder="john@example.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <input type="text" className="input-field" placeholder="How can we help you?" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea className="input-field min-h-[150px] resize-none" placeholder="Your message here..."></textarea>
                </div>
                <button type="button" className="btn-primary w-full py-4 text-lg">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

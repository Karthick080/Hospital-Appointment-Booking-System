import { FiShield, FiHeart, FiAward, FiUsers } from 'react-icons/fi';

export default function About() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-sky-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About MediCare</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A legacy of excellence in healthcare. We are committed to providing compassionate, high-quality medical care to our community.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&q=80" alt="Hospital Team" className="rounded-3xl shadow-xl" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Founded in 1998, MediCare started with a simple mission: to make world-class healthcare accessible to everyone. Over the past two decades, we have grown from a small clinic to a multi-specialty hospital.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Today, we serve thousands of patients every year, utilizing the latest medical technologies and bringing together some of the most respected medical professionals in the world.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-sky-50 p-6 rounded-2xl">
                  <p className="text-3xl font-bold text-sky-500 mb-2">25+</p>
                  <p className="text-gray-700 font-medium">Years of Trust</p>
                </div>
                <div className="bg-emerald-50 p-6 rounded-2xl">
                  <p className="text-3xl font-bold text-emerald-500 mb-2">10k+</p>
                  <p className="text-gray-700 font-medium">Happy Patients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">The principles that guide us in delivering exceptional care every day.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <FiHeart />, title: 'Compassion', desc: 'We treat every patient with empathy and kindness.' },
              { icon: <FiAward />, title: 'Excellence', desc: 'We strive for the highest standards in medical care.' },
              { icon: <FiShield />, title: 'Integrity', desc: 'We maintain honesty and transparency in all we do.' },
              { icon: <FiUsers />, title: 'Collaboration', desc: 'We work together as a team for patient well-being.' },
            ].map((v, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center">
                <div className="w-16 h-16 bg-sky-50 text-sky-500 rounded-full flex items-center justify-center text-2xl mx-auto mb-6">
                  {v.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{v.title}</h3>
                <p className="text-gray-500 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

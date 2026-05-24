export default function SpaceNGOWebsite() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Hero Section */}
      <section className="bg-green-700 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl font-bold leading-tight mb-6">
              Sustainable Pastoralist Care and Empowerment (SPACE)
            </h1>
            <p className="text-lg mb-6 leading-relaxed">
              Empowering pastoralist communities through education, health,
              climate resilience, water access, women and youth empowerment,
              and sustainable livelihoods.
            </p>
            <div className="flex gap-4">
              <button className="bg-white text-green-700 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition">
                Donate Now
              </button>
              <button className="border border-white px-6 py-3 rounded-2xl font-semibold hover:bg-white hover:text-green-700 transition">
                Learn More
              </button>
            </div>
          </div>

          <div className="bg-white/10 rounded-3xl p-10 shadow-2xl backdrop-blur-sm">
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="leading-relaxed text-lg">
              A resilient and empowered pastoralist society with access to
              quality education, healthcare, sustainable livelihoods, clean
              water, and equal opportunities for women and youth.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">About SPACE</h2>
          <p className="text-lg max-w-4xl mx-auto leading-relaxed text-gray-700">
            SPACE is a community-driven non-governmental organization dedicated
            to improving the lives of pastoralist communities in Kenya through
            inclusive development programs. We work with local communities,
            youth groups, women, and stakeholders to create lasting impact.
          </p>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Our Programs
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Education',
                text: 'Supporting access to quality education and school empowerment initiatives.'
              },
              {
                title: 'Health & Nutrition',
                text: 'Improving community health awareness and nutrition programs.'
              },
              {
                title: 'Climate Change Adaptation',
                text: 'Helping communities build resilience against climate challenges.'
              },
              {
                title: 'Water & Sanitation',
                text: 'Promoting clean water access and sanitation projects.'
              },
              {
                title: 'Women & Youth Empowerment',
                text: 'Creating opportunities through training, mentorship, and economic inclusion.'
              },
              {
                title: 'Livelihood Support',
                text: 'Strengthening sustainable income-generating activities for families.'
              }
            ].map((program, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition"
              >
                <h3 className="text-2xl font-semibold mb-4 text-green-700">
                  {program.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{program.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="bg-green-50 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Our Impact</h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              ['5+', 'Communities Reached'],
              ['1000+', 'People Empowered'],
              ['20+', 'Projects Initiated'],
              ['10+', 'Partner Organizations']
            ].map(([number, label], index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg"
              >
                <div className="text-4xl font-bold text-green-700 mb-3">
                  {number}
                </div>
                <p className="text-gray-600">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
            <p className="text-lg text-gray-600 mb-6">
              We would love to hear from you. Reach out to partner, volunteer,
              or support our programs.
            </p>

            <div className="space-y-4 text-gray-700">
              <p>
                <strong>Organization:</strong> Sustainable Pastoralist Care and
                Empowerment (SPACE)
              </p>
              <p>
                <strong>Address:</strong> P.O Box 101-60500, Marsabit, Kenya
              </p>
              <p>
                <strong>Phone:</strong> +254 717 216 611
              </p>
              <p>
                <strong>Email:</strong> info@spaceimpact.org
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-3xl shadow-lg">
            <form className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              />
              <textarea
                placeholder="Your Message"
                rows="5"
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              ></textarea>

              <button className="bg-green-700 text-white px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p>
            © 2026 Sustainable Pastoralist Care and Empowerment (SPACE). All
            rights reserved.
          </p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white">
              Facebook
            </a>
            <a href="#" className="hover:text-white">
              Twitter
            </a>
            <a href="#" className="hover:text-white">
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

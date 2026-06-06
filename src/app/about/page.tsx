import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold">About Us</h1>
          <p className="mt-4 text-lg text-blue-100 max-w-2xl mx-auto">
            Learn about our mission, vision, and the impact we make in the world
            of marketing.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-blue-50 rounded-2xl p-8">
              <div className="text-4xl mb-4">🎯</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Our Mission
              </h2>
              <p className="text-gray-600 leading-relaxed">
                To educate and inspire the next generation of marketing
                professionals through innovative curriculum, cutting-edge
                research, and real-world experience. We strive to bridge the gap
                between academic theory and industry practice.
              </p>
            </div>
            <div className="bg-purple-50 rounded-2xl p-8">
              <div className="text-4xl mb-4">👁️</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Our Vision
              </h2>
              <p className="text-gray-600 leading-relaxed">
                To be a globally recognized center of marketing excellence,
                known for producing visionary leaders who shape the future of
                marketing through creativity, ethical practice, and data-driven
                decision making.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "30+", label: "Faculty Members" },
              { number: "1,200+", label: "Students Enrolled" },
              { number: "50+", label: "Industry Partners" },
              { number: "15+", label: "Research Centers" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-bold text-blue-600">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-500 mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Our Values
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              The principles that guide everything we do.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "💡",
                title: "Innovation",
                description:
                  "We embrace change and encourage creative thinking to solve complex marketing challenges.",
              },
              {
                icon: "📊",
                title: "Excellence",
                description:
                  "We hold ourselves to the highest standards of quality in education, research, and practice.",
              },
              {
                icon: "🤝",
                title: "Collaboration",
                description:
                  "We believe in the power of teamwork and building strong partnerships across disciplines.",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="text-center p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">
            Ready to Work With Us?
          </h2>
          <p className="mt-4 text-blue-100 text-lg max-w-2xl mx-auto">
            Partner with us to take your marketing efforts to the next level.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center px-8 py-3.5 rounded-lg bg-white text-blue-700 font-semibold text-sm hover:bg-gray-100 transition-all shadow-lg"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </>
  );
}

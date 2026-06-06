import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Team from "@/components/Team";
import BlogSection from "@/components/BlogSection";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />

      {/* About Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Shaping the Future of Marketing
              </h2>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                Our department is dedicated to advancing the science and art of
                marketing through innovative research, hands-on education, and
                industry partnerships. We prepare the next generation of
                marketing leaders to thrive in a rapidly evolving digital
                landscape.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-8">
                <div>
                  <div className="text-3xl font-bold text-blue-600">20+</div>
                  <div className="text-sm text-gray-500 mt-1">
                    Years of Excellence
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">500+</div>
                  <div className="text-sm text-gray-500 mt-1">
                    Projects Delivered
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">98%</div>
                  <div className="text-sm text-gray-500 mt-1">
                    Client Satisfaction
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center">
                <span className="text-8xl opacity-60">📈</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Services />
      <Team />
      <BlogSection />

      {/* Contact Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Get in Touch
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Have a project in mind? We&apos;d love to hear from you.
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

import React from "react";
import {
  Target,
  Lightbulb,
  TrendingUp,
  Handshake,
  Briefcase,
  Link,
  Backpack,
  ArrowLeft,
} from "lucide-react";

const About = () => {
  return (
    <>
      <div className="flex min-h-screen">
        <div className="flex-grow p-10 bg-[#f7f7f7]">
          {/* Header Section */}
          <header className="text-center mb-12">
            <h1 className="text-5xl font-extrabold text-[#422ec7] mb-3">
              Job Train: Your Career Navigator 🚀
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              We are redefining the job search experience by prioritizing
              clarity, efficiency, and data-driven matching.
            </p>
          </header>

          {/* --- */}

          {/* Mission and Vision Section */}
          <section className="grid md:grid-cols-2 gap-8 mb-16 max-w-6xl mx-auto">
            {/* Our Mission */}
            <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-[#422ec7] transition duration-300 hover:shadow-2xl">
              <Target className="w-8 h-8 text-[#422ec7] mb-4" />
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                🎯 Our Mission
              </h2>
              <p className="text-gray-600">
                Our mission is clear: **To unlock the right career door for
                everyone.** Instead of overwhelming you with thousands of
                listings, we use advanced filtering and smart analytics to
                connect you only with the most relevant and high-potential
                opportunities.
              </p>
            </div>

            {/* Our Vision */}
            <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-purple-500 transition duration-300 hover:shadow-2xl">
              <Lightbulb className="w-8 h-8 text-purple-500 mb-4" />
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                💡 Our Vision
              </h2>
              <p className="text-gray-600">
                We envision a future where job hunting is a simple, pleasant
                experience, driven by data and guided by transparency. Job Train
                aims to be the indispensable tool for smart, stress-free career
                progression globally.
              </p>
            </div>
          </section>

          {/* --- */}

          {/* Key Features/Value Proposition Section */}
          <section className="max-w-6xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
              ✨ Why Choose Job Train?
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Feature 1: Salary Trend */}
              <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center text-center">
                <TrendingUp className="w-6 h-6 text-green-500 mb-3" />
                <h3 className="font-semibold text-lg mb-1">
                  Data-Driven Salary Insights
                </h3>
                <p className="text-sm text-gray-500">
                  View "Salary Trend" graphs to analyze role-specific pay
                  changes over time, giving you powerful negotiation leverage.
                </p>
              </div>

              {/* Feature 2: Focused UI */}
              <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center text-center">
                <Briefcase className="w-6 h-6 text-red-500 mb-3" />
                <h3 className="font-semibold text-lg mb-1">
                  Focused Top Company Matches
                </h3>
                <p className="text-sm text-gray-500">
                  Instantly see the Top 5 trending companies hiring now, keeping
                  you updated on real-time market demands.
                </p>
              </div>

              {/* Feature 3: Efficient Filtering */}
              <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center text-center">
                <h3 className="font-semibold text-lg mb-1">
                  Minimalist & Smart Filters
                </h3>
                <p className="text-sm text-gray-500">
                  Our intuitive filters, including the smart salary slider, cut
                  down on search time, delivering better results faster.
                </p>
              </div>
            </div>
          </section>

          {/* --- */}

          {/* Call to Action Section */}
          <section className="text-center p-10 bg-gradient-to-r from-[#422ec7] to-[#6a5acd] rounded-2xl shadow-2xl max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-3">
              Ready to Find Your Next Great Opportunity?
            </h2>
            <p className="text-white/80 mb-6">
              Join the smart way to job search. Your next career milestone is
              just a few clicks away.
            </p>
            {/* Link to the Home/Dashboard Page */}
            <a
              href="/"
              className="inline-flex items-center space-x-2 px-8 py-3 bg-white text-[#422ec7] font-bold rounded-full shadow-lg hover:bg-gray-100 transition transform hover:scale-105"
            >
              <Briefcase className="w-5 h-5" />
              <span>Discover Jobs Now</span>
            </a>
          </section>
        </div>
      </div>
    </>
  );
};

export default About;

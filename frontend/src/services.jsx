import React from "react";
import {
  Search,
  Briefcase,
  Lightbulb,
  TrendingUp,
  Users,
  ShieldCheck,
  Gem,
  Mail,
} from "lucide-react";

// Simplified ServiceCard
const ServiceCard = ({
  icon: Icon,
  title,
  description,
  bgColor,
  textColor,
  borderColor,
}) => (
  <div
    className={`bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center text-center transform hover:scale-105 transition-all duration-300 border-t-4 ${borderColor}`}
  >
    <div className={`p-4 rounded-full mb-6 ${bgColor}`}>
      <Icon className={`w-8 h-8 ${textColor}`} />
    </div>
    <h3 className="text-2xl font-bold text-gray-800 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

const Services = () => {
  const services = [
    {
      icon: Search,
      title: "Intelligent Job Matching",
      description: "AI-powered job matching for your skills and aspirations.",
      bgColor: "bg-blue-100",
      textColor: "text-blue-600",
      borderColor: "border-blue-500",
    },
    {
      icon: TrendingUp,
      title: "Dynamic Salary Insights",
      description: "Access real-time salary trends to negotiate confidently.",
      bgColor: "bg-purple-100",
      textColor: "text-purple-600",
      borderColor: "border-purple-500",
    },
    {
      icon: Users,
      title: "Top Company Spotlights",
      description: "Discover leading companies and their work culture.",
      bgColor: "bg-green-100",
      textColor: "text-green-600",
      borderColor: "border-green-500",
    },
    {
      icon: Lightbulb,
      title: "Personalized Career Guidance",
      description: "Tailored recommendations for your professional growth.",
      bgColor: "bg-orange-100",
      textColor: "text-orange-600",
      borderColor: "border-orange-500",
    },
    {
      icon: ShieldCheck,
      title: "Secure Application Process",
      description: "Robust security ensures your data is always safe.",
      bgColor: "bg-red-100",
      textColor: "text-red-600",
      borderColor: "border-red-500",
    },
    {
      icon: Gem,
      title: "Premium Pro Benefits",
      description: "Unlock exclusive features with our Pro membership.",
      bgColor: "bg-indigo-100",
      textColor: "text-indigo-600",
      borderColor: "border-indigo-500",
    },
  ];

  return (
    <div className="flex min-h-screen">
      <div className="flex-grow bg-[#f7f7f7] pb-16">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-[#422ec7] to-[#8842e7] text-white py-24 text-center shadow-lg">
          <div className="max-w-4xl mx-auto px-6">
            <h1 className="text-6xl font-extrabold mb-4">
              Our Services: Empowering Your Career Journey
            </h1>
            <p className="text-xl opacity-90 mb-8">
              Discover how Job Train is revolutionizing how you find your dream
              job.
            </p>
            <a
              href="/"
              className="inline-flex items-center space-x-3 px-10 py-4 bg-white text-[#422ec7] font-bold rounded-full shadow-lg hover:bg-gray-100 transition transform hover:scale-105"
            >
              <Briefcase className="w-5 h-5" />
              <span>Explore All Jobs</span>
            </a>
          </div>
        </section>

        {/* Services Grid */}
        <section className="px-10 py-16 max-w-7xl mx-auto">
          <h2 className="text-4xl font-extrabold text-gray-800 text-center mb-12">
            What We Offer
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, idx) => (
              <ServiceCard key={idx} {...s} />
            ))}
          </div>
        </section>

        {/* Feature Highlight Section */}
        <section className="px-10 py-16 bg-white max-w-7xl mx-auto rounded-3xl shadow-2xl mt-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center md:justify-start">
              <img
                src="./wilyer.png"
                alt="Career Growth"
                className="rounded-xl shadow-lg w-full h-80 max-w-md md:max-w-none"
              />
            </div>
            <div>
              <h2 className="text-4xl font-extrabold text-gray-800 mb-6 leading-tight">
                Beyond Job Listings: Your Partner in Professional Growth
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                We empower your entire career trajectory with skill development
                and networking opportunities.
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center text-lg font-medium">
                  <ShieldCheck className="w-5 h-5 text-green-500 mr-3" />{" "}
                  Expertly vetted opportunities
                </li>
                <li className="flex items-center text-lg font-medium">
                  <ShieldCheck className="w-5 h-5 text-green-500 mr-3" />{" "}
                  Continuous learning resources
                </li>
                <li className="flex items-center text-lg font-medium">
                  <ShieldCheck className="w-5 h-5 text-green-500 mr-3" />{" "}
                  Community and mentorship access
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Footer */}
        <section className="text-center p-12 bg-gradient-to-l from-purple-600 to-pink-500 rounded-2xl shadow-2xl max-w-6xl mx-auto mt-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Accelerate Your Career?
          </h2>
          <p className="text-white/80 text-xl mb-8">
            Join thousands of professionals already finding success with Job
            Train.
          </p>
          <a
            href="/"
            className="inline-flex items-center space-x-3 px-10 py-4 bg-white text-purple-600 font-bold rounded-full shadow-lg hover:bg-gray-100 transition transform hover:scale-105"
          >
            <Mail className="w-5 h-5" />
            <span>Get Started Today!</span>
          </a>
        </section>
      </div>
    </div>
  );
};

export default Services;

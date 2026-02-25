import React from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Target, Users, Award, Zap } from 'lucide-react';

export const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide the most accurate and reliable email verification service, helping businesses maintain clean and effective communication channels.'
    },
    {
      icon: Users,
      title: 'Our Team',
      description: 'A diverse group of experts passionate about data quality, security, and customer success, working together to deliver excellence.'
    },
    {
      icon: Award,
      title: 'Our Values',
      description: 'Integrity, innovation, and customer-centricity guide everything we do. We believe in transparency and building lasting relationships.'
    },
    {
      icon: Zap,
      title: 'Our Technology',
      description: 'Cutting-edge AI and machine learning algorithms power our platform, ensuring the highest accuracy and fastest processing times.'
    }
  ];

  const stats = [
    { value: '500M+', label: 'Validations Processed' },
    { value: '50K+', label: 'Happy Customers' },
    { value: '99.9%', label: 'Uptime Guarantee' },
    { value: '24/7', label: 'Customer Support' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
            We're on a mission to help businesses communicate better through verified, accurate email data
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Story</h2>
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="mb-4">
              Founded in 2020, we started with a simple observation: businesses were losing millions in
              revenue due to invalid email addresses and poor data quality. We knew there had to be a
              better way.
            </p>
            <p className="mb-4">
              Our founders, a team of data scientists and software engineers, set out to build the most
              accurate and reliable email verification service on the market. Using advanced AI and
              machine learning, we developed a platform that could validate emails in real-time with
              unprecedented accuracy.
            </p>
            <p>
              Today, we're proud to serve over 50,000 businesses worldwide, processing millions of
              validations every day. But we're just getting started. We continue to innovate and improve,
              always putting our customers first.
            </p>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">What Drives Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} hover>
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 rounded-lg flex-shrink-0">
                      <value.icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                      <p className="text-gray-600">{value.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Join Us on Our Journey</h2>
          <p className="text-xl text-white/90 mb-8">
            Be part of the future of email verification and data quality
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors font-medium">
              Get Started
            </button>
            <button className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors font-medium">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

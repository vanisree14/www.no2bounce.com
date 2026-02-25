import React from 'react';
import { Check, X } from 'lucide-react';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export const Compare = () => {
  const features = [
    { name: 'Email Verification', us: true, competitor1: true, competitor2: false },
    { name: 'Real-time Validation', us: true, competitor1: false, competitor2: true },
    { name: 'Bulk Processing', us: true, competitor1: true, competitor2: true },
    { name: 'API Access', us: true, competitor1: true, competitor2: false },
    { name: 'AI-Powered Detection', us: true, competitor1: false, competitor2: false },
    { name: 'Fraud Prevention', us: true, competitor1: false, competitor2: true },
    { name: '24/7 Support', us: true, competitor1: false, competitor2: false },
    { name: 'Custom Integration', us: true, competitor1: true, competitor2: false },
    { name: 'Advanced Analytics', us: true, competitor1: false, competitor2: false },
    { name: 'GDPR Compliant', us: true, competitor1: true, competitor2: true }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="info" className="mb-4">Feature Comparison</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            See How We Compare
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Compare our features with leading competitors and see why thousands choose us
          </p>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Feature
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    <div className="flex flex-col items-center">
                      <span className="text-blue-600">Our Platform</span>
                      <Badge variant="success" className="mt-1">Best Value</Badge>
                    </div>
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    Competitor A
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    Competitor B
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {features.map((feature, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                      {feature.name}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {feature.us ? (
                        <Check className="w-6 h-6 text-green-600 mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-red-400 mx-auto" />
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {feature.competitor1 ? (
                        <Check className="w-6 h-6 text-green-600 mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-red-400 mx-auto" />
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {feature.competitor2 ? (
                        <Check className="w-6 h-6 text-green-600 mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-red-400 mx-auto" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">Ready to get started?</p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Start Free Trial
            </button>
            <button className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

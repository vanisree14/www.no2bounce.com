import { Code, Plug, Webhook, Database } from "lucide-react";

export const Integrations = () => {
  const integrations = [
    { name: "Mailchimp", logo: "https://cdn.prod.website-files.com/66eae2cbd6e32c79aa790593/66eae2cbd6e32c79aa7905c5_mailchimp.svg" },
    { name: "HubSpot", logo: "https://cdn.prod.website-files.com/66eae2cbd6e32c79aa790593/66eae2cbd6e32c79aa7905c6_hubspot.svg" },
    { name: "Salesforce", logo: "https://cdn.prod.website-files.com/66eae2cbd6e32c79aa790593/66eae2cbd6e32c79aa7905c7_salesforce.svg" },
    { name: "ActiveCampaign", logo: "https://cdn.prod.website-files.com/66eae2cbd6e32c79aa790593/66eae2cbd6e32c79aa7905c8_activecampaign.svg" },
    { name: "SendGrid", logo: "https://cdn.prod.website-files.com/66eae2cbd6e32c79aa790593/66eae2cbd6e32c79aa7905c9_sendgrid.svg" },
    { name: "Zapier", logo: "https://cdn.prod.website-files.com/66eae2cbd6e32c79aa790593/66eae2cbd6e32c79aa7905ca_zapier.svg" },
  ];

  return (
    <div className="pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 font-sora">
            Integrations
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect No2Bounce with your favorite tools and platforms. Seamless integration with the tools you already use.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow">
            <Code className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-3 font-sora">REST API</h3>
            <p className="text-gray-600">
              Full-featured REST API with comprehensive documentation for custom integrations.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow">
            <Webhook className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-3 font-sora">Webhooks</h3>
            <p className="text-gray-600">
              Real-time notifications and data sync with webhook support for all events.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow">
            <Database className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-3 font-sora">Bulk Upload</h3>
            <p className="text-gray-600">
              CSV, Excel, and database imports for processing large email lists efficiently.
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center font-sora">
            Popular Integrations
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {integrations.map((integration) => (
              <div
                key={integration.name}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex items-center justify-center hover:shadow-lg transition-shadow"
              >
                <img
                  src={integration.logo}
                  alt={integration.name}
                  className="h-12 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12 text-white text-center">
          <Plug className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-sora">Need a Custom Integration?</h2>
          <p className="text-xl mb-8 opacity-90">Our team can help you build custom integrations for your specific needs.</p>
          <a
            href="https://no2bounce.zohobookings.in/"
            className="inline-block bg-white text-purple-600 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Contact Sales
          </a>
        </div>
      </div>
    </div>
  );
};

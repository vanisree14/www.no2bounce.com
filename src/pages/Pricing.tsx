import { Check } from "lucide-react";

export const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "$29",
      period: "/month",
      description: "Perfect for small businesses and startups",
      features: [
        "10,000 verifications/month",
        "Real-time API access",
        "99.9% accuracy guarantee",
        "Email support",
        "Basic reporting",
      ],
      cta: "Start Free Trial",
      highlighted: false,
    },
    {
      name: "Professional",
      price: "$99",
      period: "/month",
      description: "Ideal for growing businesses",
      features: [
        "50,000 verifications/month",
        "Real-time API access",
        "99.9% accuracy guarantee",
        "Priority email support",
        "Advanced reporting",
        "Bulk verification",
        "Webhook integration",
      ],
      cta: "Start Free Trial",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large-scale operations",
      features: [
        "Unlimited verifications",
        "Real-time API access",
        "99.9% accuracy guarantee",
        "24/7 phone support",
        "Custom reporting",
        "Dedicated account manager",
        "Custom integrations",
        "SLA guarantee",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ];

  return (
    <div className="pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 font-sora">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the plan that fits your needs. All plans include our 99.9% accuracy guarantee.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 ${
                plan.highlighted
                  ? "bg-gradient-to-br from-blue-600 to-cyan-600 text-white shadow-2xl scale-105"
                  : "bg-white border border-gray-200 shadow-lg"
              } hover:shadow-xl transition-all`}
            >
              <h3 className={`text-2xl font-bold mb-2 font-sora ${plan.highlighted ? "text-white" : "text-gray-900"}`}>
                {plan.name}
              </h3>
              <p className={`mb-6 ${plan.highlighted ? "text-white/90" : "text-gray-600"}`}>
                {plan.description}
              </p>
              <div className="mb-6">
                <span className={`text-5xl font-bold font-sora ${plan.highlighted ? "text-white" : "text-gray-900"}`}>
                  {plan.price}
                </span>
                <span className={`text-xl ${plan.highlighted ? "text-white/80" : "text-gray-600"}`}>
                  {plan.period}
                </span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlighted ? "text-white" : "text-green-600"}`} />
                    <span className={plan.highlighted ? "text-white" : "text-gray-700"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={plan.name === "Enterprise" ? "https://no2bounce.zohobookings.in/" : "https://app.no2bounce.com/sign-up"}
                className={`block text-center font-semibold px-6 py-3 rounded-lg transition-colors ${
                  plan.highlighted
                    ? "bg-white text-blue-600 hover:bg-gray-100"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 font-sora">
            Need a custom plan?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            We can create a tailored solution for your specific requirements.
          </p>
          <a
            href="https://no2bounce.zohobookings.in/"
            className="inline-block bg-blue-600 text-white font-semibold px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Schedule a Call
          </a>
        </div>
      </div>
    </div>
  );
};

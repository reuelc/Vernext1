import { Check } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Starter',
    price: 'Php 88,000',
    period: 'one-time',
    description: 'Perfect for brochure websites and getting your presence online.',
    features: [
      'Up to 10 pages',
      'Responsive Design',
      'Content Management System',
      '1 Week Turnaround',
      'Basic SEO Setup',
    ],
    cta: 'Choose Starter',
    popular: false,
  },
  {
    name: 'Professional',
    price: 'Custom',
    period: 'per project',
    description: 'Ideal for complex applications and businesses ready to scale.',
    features: [
      'Everything in Starter, plus:',
      'Custom Application Features',
      'Backend & Database Integration',
      'User Authentication',
      'Priority Support',
    ],
    cta: 'Contact Us',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'retainer',
    description: 'Comprehensive solutions for large-scale enterprise needs.',
    features: [
      'Everything in Professional, plus:',
      'Advanced AI/ML Integration',
      'Dedicated Ongoing Support',
      'Scalable Infrastructure',
      'Service Level Agreement (SLA)',
    ],
    cta: 'Contact Us',
    popular: false,
  },
];

const PricingPage = () => {
  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold">Flexible Pricing for Every Need</h1>
          <p className="text-lg text-gray-600 mt-2">Choose the plan that's right for your project.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`bg-white rounded-lg shadow-lg p-8 flex flex-col ${
                tier.popular ? 'border-2 border-brand-teal' : ''
              }`}
            >
              {tier.popular && (
                <div className="text-center mb-4">
                  <span className="bg-brand-teal text-white text-xs font-bold px-3 py-1 rounded-full uppercase">Most Popular</span>
                </div>
              )}
              <h3 className="text-2xl font-bold text-center">{tier.name}</h3>
              <p className="text-center text-gray-500 mt-2">{tier.description}</p>
              <div className="text-center my-6">
                <span className="text-4xl font-bold">{tier.price}</span>
                <span className="text-gray-500">/{tier.period}</span>
              </div>
              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="w-5 h-5 text-green-500 mr-3" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                    tier.popular
                      ? 'bg-brand-dark-teal text-white hover:bg-brand-teal'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingPage;

import { Briefcase, Database, Users } from 'lucide-react';

const services = [
  {
    icon: <Briefcase className="w-12 h-12 text-brand-teal" />,
    title: 'Web Application Development',
    description: 'We build high-performance, scalable web applications tailored to your business needs using modern technologies like React, Next.js, and TypeScript. From single-page applications to complex enterprise platforms, we deliver robust solutions.'
  },
  {
    icon: <Users className="w-12 h-12 text-brand-teal" />,
    title: 'CRM Consultation & Implementation',
    description: 'We help you choose and implement the right Customer Relationship Management (CRM) system to streamline your sales, marketing, and customer service processes. We specialize in customizing and integrating CRMs to fit your unique workflow.'
  },
  {
    icon: <Database className="w-12 h-12 text-brand-teal" />,
    title: 'Backend & Infrastructure',
    description: 'Our team designs and builds secure, scalable backend systems and cloud infrastructure. We leverage serverless technologies and robust databases like Supabase and PostgreSQL to ensure your application is reliable and ready for growth.'
  }
];

const ServicesPage = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold">Our Services</h1>
        <p className="text-lg text-gray-600 mt-2">Providing expert solutions to power your digital transformation.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-10">
        {services.map((service, index) => (
          <div key={index} className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="flex justify-center mb-6">
              {service.icon}
            </div>
            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;

import Image from 'next/image';
import { Target, Eye, Code } from 'lucide-react';

const teamMembers = [
  {
    name: 'Jules Verne',
    role: 'Founder & CEO',
    imageUrl: 'https://placehold.co/400x400/2C5F5D/ffffff?text=JV',
  },
  {
    name: 'Alexandre Dumas',
    role: 'Lead AI Engineer',
    imageUrl: 'https://placehold.co/400x400/7DB5A6/ffffff?text=AD',
  },
  {
    name: 'Victor Hugo',
    role: 'Senior React Developer',
    imageUrl: 'https://placehold.co/400x400/2C5F5D/ffffff?text=VH',
  },
  {
    name: 'Amantine Dupin',
    role: 'UX/UI Designer',
    imageUrl: 'https://placehold.co/400x400/7DB5A6/ffffff?text=AD',
  },
];

const AboutPage = () => {
  return (
    <div className="bg-white">
      {/* Mission and Values Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold">About Vernext</h1>
          <p className="text-lg text-gray-600 mt-2">Innovating the future of web development, today.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-700 mb-6">
              Our mission is to empower businesses by building next-generation web applications with unparalleled speed and intelligence. We harness the power of AI and modern web technologies to turn visionary ideas into reality.
            </p>
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start"><Target className="w-6 h-6 text-brand-teal mr-3 mt-1" /><span><strong>Innovation:</strong> We constantly explore new technologies and approaches to deliver cutting-edge solutions.</span></li>
              <li className="flex items-start"><Eye className="w-6 h-6 text-brand-teal mr-3 mt-1" /><span><strong>Transparency:</strong> We believe in open communication and a collaborative process with our clients.</span></li>
              <li className="flex items-start"><Code className="w-6 h-6 text-brand-teal mr-3 mt-1" /><span><strong>Excellence:</strong> We are committed to writing clean, efficient, and maintainable code to ensure the highest quality.</span></li>
            </ul>
          </div>
          <div>
            {/* You can place an image here, e.g., an office photo */}
            <Image src="https://placehold.co/800x600/7DB5A6/ffffff?text=Vernext+Team" alt="Vernext Team" width={800} height={600} className="rounded-lg shadow-xl" />
          </div>
        </div>
      </div>

      {/* Development Approach Section */}
      <div className="bg-gray-50">
        <div className="container mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Our Development Approach</h2>
            <p className="text-lg text-gray-600 mt-2">A streamlined process for quality and speed.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-xl font-bold mb-2">1. Consultation</h3>
              <p className="text-gray-600">We start with a deep dive into your goals and requirements.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">2. AI-Assisted Dev</h3>
              <p className="text-gray-600">We use AI tools to rapidly prototype and build core features.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">3. Human-Centered QA</h3>
              <p className="text-gray-600">Our expert developers conduct rigorous testing and refinement.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">4. Deployment & Support</h3>
              <p className="text-gray-600">We deploy your app and provide ongoing support for success.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Meet Our Team</h2>
          <p className="text-lg text-gray-600 mt-2">The minds behind the magic.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <div key={member.name} className="text-center">
              <Image
                src={member.imageUrl}
                alt={member.name}
                width={400}
                height={400}
                className="rounded-full w-40 h-40 mx-auto mb-4 shadow-md"
              />
              <h4 className="text-xl font-bold">{member.name}</h4>
              <p className="text-gray-500">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

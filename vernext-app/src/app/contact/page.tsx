import ContactForm from '@/components/ContactForm';
import { Mail, Phone, Calendar } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold">Get in Touch</h1>
          <p className="text-lg text-gray-600 mt-2">We'd love to hear from you. Let's build something amazing together.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form Section */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
            <ContactForm />
          </div>

          {/* Direct Contact & Booking Section */}
          <div className="space-y-8">
            {/* Direct Info */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold mb-6">Direct Contact</h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="w-6 h-6 text-brand-teal mr-4" />
                  <a href="mailto:hello@vernext.com" className="text-gray-700 hover:text-brand-dark-teal">
                    hello@vernext.com
                  </a>
                </div>
                <div className="flex items-center">
                  <Phone className="w-6 h-6 text-brand-teal mr-4" />
                  <span className="text-gray-700">(+63) 917 123 4567</span>
                </div>
              </div>
            </div>

            {/* Calendar Booking */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold mb-6">Book a Consultation</h2>
              <p className="text-gray-600 mb-4">
                Schedule a free 30-minute call with us to discuss your project in detail.
              </p>
              <button className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-white bg-brand-dark-teal hover:bg-brand-teal">
                <Calendar className="w-5 h-5 mr-3" />
                Book a Call via Calendly
              </button>
              <p className="text-xs text-gray-500 mt-2 text-center">
                (This would link to an external booking page)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

"use client";

import Image from "next/image";
import TechnologyIcon from "@/components/TechnologyIcon";
import { Code, Wind, Database, Triangle, BrainCircuit, Type, Layers } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const technologies = [
  { name: 'Next.js', icon: <Layers className="w-8 h-8 text-brand-dark-teal" /> },
  { name: 'React', icon: <Code className="w-8 h-8 text-brand-dark-teal" /> },
  { name: 'TypeScript', icon: <Type className="w-8 h-8 text-brand-dark-teal" /> },
  { name: 'Tailwind CSS', icon: <Wind className="w-8 h-8 text-brand-dark-teal" /> },
  { name: 'Supabase', icon: <Database className="w-8 h-8 text-brand-dark-teal" /> },
  { name: 'Vercel', icon: <Triangle className="w-8 h-8 text-brand-dark-teal" /> },
  { name: 'AI Tools', icon: <BrainCircuit className="w-8 h-8 text-brand-dark-teal" /> },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-brand-dark-teal text-white py-20">
        <div className="container mx-auto text-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Build Next-Generation Apps with AI-Powered Development</h1>
          <p className="text-lg text-brand-teal mb-8">Vernext builds next-generation web applications rapidly using AI tools and React technology.</p>
          <button className="bg-brand-teal text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-80 transition-colors">
            Get Started
          </button>
        </div>
      </section>

      {/* Features Section */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Why Choose Vernext?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedSection delay={0.1}>
              <div className="p-8 shadow-lg rounded-lg h-full">
                <h3 className="text-2xl font-bold mb-4">Lightning Fast Development</h3>
                <p>We leverage AI to accelerate the development process, delivering your project faster than ever.</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="p-8 shadow-lg rounded-lg h-full">
                <h3 className="text-2xl font-bold mb-4">Modern Tech Stack</h3>
                <p>We use the latest technologies like Next.js, React, and TypeScript to build robust and scalable applications.</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <div className="p-8 shadow-lg rounded-lg h-full">
                <h3 className="text-2xl font-bold mb-4">AI-Powered Solutions</h3>
                <p>Our expertise in AI allows us to create intelligent and innovative solutions tailored to your needs.</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </AnimatedSection>

      {/* How It Works Section */}
      <AnimatedSection className="bg-gray-50 py-20">
        <div className="container mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Our 4-Step Process</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <AnimatedSection delay={0.1}><div className="p-4"><h3 className="text-xl font-bold mb-2">1. Consultation</h3><p>We start by understanding your vision and requirements.</p></div></AnimatedSection>
            <AnimatedSection delay={0.2}><div className="p-4"><h3 className="text-xl font-bold mb-2">2. AI Development</h3><p>Our AI-powered tools and expert developers get to work.</p></div></AnimatedSection>
            <AnimatedSection delay={0.3}><div className="p-4"><h3 className="text-xl font-bold mb-2">3. QA & Testing</h3><p>We rigorously test your application to ensure quality.</p></div></AnimatedSection>
            <AnimatedSection delay={0.4}><div className="p-4"><h3 className="text-xl font-bold mb-2">4. Deployment</h3><p>We deploy your application for the world to see.</p></div></AnimatedSection>
          </div>
        </div>
      </AnimatedSection>

      {/* Technology Showcase Section */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Technologies We Use</h2>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
            {technologies.map((tech) => (
              <TechnologyIcon key={tech.name} name={tech.name} icon={tech.icon} />
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Testimonials Section */}
      <AnimatedSection className="bg-gray-50 py-20">
        <div className="container mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">What Our Clients Say</h2>
          <div className="grid md:grid-cols-1 gap-8 max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <p className="text-gray-600 italic mb-4">"Vernext delivered our project ahead of schedule and beyond our expectations. Their AI-powered approach is a game-changer."</p>
              <p className="font-bold text-brand-dark-teal">- Jane Doe, CEO of TechCorp</p>
            </div>
            {/* In a real carousel, there would be more testimonials here */}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="bg-brand-teal text-white py-20">
        <div className="container mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to build your next-gen app?</h2>
          <p className="text-lg mb-8">Let's discuss your project and how Vernext can help you achieve your goals.</p>
          <button className="bg-white text-brand-dark-teal font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-colors">
            Contact Us
          </button>
        </div>
      </AnimatedSection>
    </div>
  );
}

"use client";

import { useState } from 'react';
import Image from 'next/image';
import { templatesData, categories, Template } from '@/lib/templates-data';
import TemplateCard from '@/components/TemplateCard';

const TemplatesPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  const filteredTemplates = activeCategory === 'All'
    ? templatesData
    : templatesData.filter(t => t.category === activeCategory);

  const handleViewTemplate = (template: Template) => {
    setSelectedTemplate(template);
  };

  const handleCloseModal = () => {
    setSelectedTemplate(null);
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">Application Templates</h1>
        <p className="text-lg text-gray-600 mt-2">Explore our pre-built templates to kickstart your project.</p>
      </div>

      <div className="flex justify-center flex-wrap gap-2 mb-12">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-full font-semibold text-sm transition-colors ${
              activeCategory === category
                ? 'bg-brand-dark-teal text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTemplates.map(template => (
          <TemplateCard key={template.id} template={template} onView={handleViewTemplate} />
        ))}
      </div>

      {selectedTemplate && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50"
          onClick={handleCloseModal}
        >
          <div
            className="bg-white rounded-lg shadow-2xl max-w-2xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()} // Prevent modal from closing when clicking inside
          >
            <Image
              src={selectedTemplate.imageUrl}
              alt={selectedTemplate.name}
              width={800}
              height={600}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h2 className="text-3xl font-bold mb-2">{selectedTemplate.name}</h2>
              <p className="text-md text-gray-500 mb-4">{selectedTemplate.category}</p>
              <p className="text-gray-700">{selectedTemplate.description}</p>
              <button
                onClick={handleCloseModal}
                className="mt-6 bg-brand-teal text-white font-bold py-2 px-6 rounded-full hover:bg-opacity-80 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplatesPage;

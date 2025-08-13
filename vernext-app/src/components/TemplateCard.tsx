import Image from 'next/image';
import type { Template } from '@/lib/templates-data';

interface TemplateCardProps {
  template: Template;
  onView: (template: Template) => void;
}

const TemplateCard = ({ template, onView }: TemplateCardProps) => {
  return (
    <div className="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      <Image
        src={template.imageUrl}
        alt={template.name}
        width={600}
        height={400}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-bold">{template.name}</h3>
        <p className="text-sm text-gray-600 mb-4">{template.category}</p>
        <button
          onClick={() => onView(template)}
          className="bg-brand-dark-teal text-white w-full py-2 rounded-md hover:bg-brand-teal transition-colors"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default TemplateCard;

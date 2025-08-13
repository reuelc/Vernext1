export type Template = {
  id: number;
  category: string;
  name: string;
  imageUrl: string;
  description: string;
};

export const categories = [
  'All',
  'Agriculture',
  'Automotive',
  'Food & Beverage',
  'Healthcare',
  'Industrial',
  'Real Estate',
  'Renewable Energy',
  'Hospitality',
];

export const templatesData: Template[] = [
  // Agriculture
  { id: 1, category: 'Agriculture', name: 'Farm Management Dashboard', imageUrl: 'https://placehold.co/600x400/7DB5A6/ffffff?text=Farm+Mgmt', description: 'A comprehensive dashboard for managing farm operations, crops, and resources.' },
  { id: 2, category: 'Agriculture', name: 'AgriMarketplace', imageUrl: 'https://placehold.co/600x400/7DB5A6/ffffff?text=AgriMarket', description: 'An online marketplace connecting farmers with buyers.' },
  { id: 3, category: 'Agriculture', name: 'Livestock Tracking System', imageUrl: 'https://placehold.co/600x400/7DB5A6/ffffff?text=Livestock+Tracker', description: 'Monitor and manage livestock health and location in real-time.' },

  // Automotive
  { id: 4, category: 'Automotive', name: 'Dealership CRM', imageUrl: 'https://placehold.co/600x400/2C5F5D/ffffff?text=Dealership+CRM', description: 'A CRM platform for car dealerships to manage sales, customers, and inventory.' },
  { id: 5, category: 'Automotive', name: 'Service Center Platform', imageUrl: 'https://placehold.co/600x400/2C5F5D/ffffff?text=Service+Platform', description: 'Manage bookings, repairs, and customer communication for auto service centers.' },
  { id: 6, category: 'Automotive', name: 'Fleet Management', imageUrl: 'https://placehold.co/600x400/2C5F5D/ffffff?text=Fleet+Mgmt', description: 'Track and manage a fleet of vehicles with real-time GPS and maintenance alerts.' },

  // Food & Beverage
  { id: 7, category: 'Food & Beverage', name: 'Restaurant Ordering System', imageUrl: 'https://placehold.co/600x400/7DB5A6/ffffff?text=Restaurant+Ordering', description: 'An online ordering system for restaurants with menu management and payment integration.' },
  { id: 8, category: 'Food & Beverage', name: 'Delivery Platform', imageUrl: 'https://placehold.co/600x400/7DB5A6/ffffff?text=Delivery+App', description: 'A platform for managing food delivery logistics and drivers.' },
  { id: 9, category: 'Food & Beverage', name: 'Recipe App', imageUrl: 'https://placehold.co/600x400/7DB5A6/ffffff?text=Recipe+App', description: 'A social platform for sharing and discovering new recipes.' },

  // Healthcare
  { id: 10, category: 'Healthcare', name: 'Patient Portal', imageUrl: 'https://placehold.co/600x400/2C5F5D/ffffff?text=Patient+Portal', description: 'A secure portal for patients to access their medical records and communicate with doctors.' },
  { id: 11, category: 'Healthcare', name: 'Telehealth Platform', imageUrl: 'https://placehold.co/600x400/2C5F5D/ffffff?text=Telehealth', description: 'A platform for virtual consultations between patients and healthcare providers.' },
  { id: 12, category: 'Healthcare', name: 'Medical Inventory Mgmt', imageUrl: 'https://placehold.co/600x400/2C5F5D/ffffff?text=Medical+Inventory', description: 'Track and manage medical supplies and equipment in a hospital or clinic.' },

  // Industrial
  { id: 13, category: 'Industrial', name: 'Manufacturing Dashboard', imageUrl: 'https://placehold.co/600x400/7DB5A6/ffffff?text=Manufacturing+Dash', description: 'Monitor production lines and factory performance in real-time.' },
  { id: 14, category: 'Industrial', name: 'Supply Chain Logistics', imageUrl: 'https://placehold.co/600x400/7DB5A6/ffffff?text=Supply+Chain', description: 'A platform to track and manage the entire supply chain from raw materials to delivery.' },
  { id: 15, category: 'Industrial', name: 'IoT Monitoring Platform', imageUrl: 'https://placehold.co/600x400/7DB5A6/ffffff?text=IoT+Platform', description: 'Monitor and control industrial IoT devices and sensors.' },

  // Real Estate
  { id: 16, category: 'Real Estate', name: 'Property Listings Platform', imageUrl: 'https://placehold.co/600x400/2C5F5D/ffffff?text=Property+Listings', description: 'A platform for real estate agents to list and manage properties for sale or rent.' },
  { id: 17, category: 'Real Estate', name: 'Real Estate CRM', imageUrl: 'https://placehold.co/600x400/2C5F5D/ffffff?text=Real+Estate+CRM', description: 'A CRM for real estate agents to manage clients, leads, and deals.' },
  { id: 18, category: 'Real Estate', name: 'Investment Property Tracker', imageUrl: 'https://placehold.co/600x400/2C5F5D/ffffff?text=Investment+Tracker', description: 'Track the performance of real estate investment properties.' },

  // Renewable Energy
  { id: 19, category: 'Renewable Energy', name: 'Solar Panel Calculator', imageUrl: 'https://placehold.co/600x400/7DB5A6/ffffff?text=Solar+Calculator', description: 'A tool to calculate the potential savings and ROI of installing solar panels.' },
  { id: 20, category: 'Renewable Energy', name: 'Energy Monitoring Dashboard', imageUrl: 'https://placehold.co/600x400/7DB5A6/ffffff?text=Energy+Monitoring', description: 'Monitor energy production and consumption from renewable sources.' },
  { id: 21, category: 'Renewable Energy', name: 'Green Marketplace', imageUrl: 'https://placehold.co/600x400/7DB5A6/ffffff?text=Green+Marketplace', description: 'A marketplace for buying and selling renewable energy credits and products.' },

  // Hospitality
  { id: 22, category: 'Hospitality', name: 'Hotel Booking Engine', imageUrl: 'https://placehold.co/600x400/2C5F5D/ffffff?text=Hotel+Booking', description: 'A booking engine for hotels to manage reservations and availability.' },
  { id: 23, category: 'Hospitality', name: 'Event Management Platform', imageUrl: 'https://placehold.co/600x400/2C5F5D/ffffff?text=Event+Mgmt', description: 'A platform for planning and managing events, from ticketing to scheduling.' },
  { id: 24, category: 'Hospitality', name: 'Travel Planning App', imageUrl: 'https://placehold.co/600x400/2C5F5D/ffffff?text=Travel+Planner', description: 'An application to help users plan and organize their travel itineraries.' },
];

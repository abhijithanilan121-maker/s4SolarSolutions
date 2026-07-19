import portfolioSeedData from './portfolio.json';

export const siteConfig = {
  name: 'S4 Solar Solutions Pvt. Ltd.',
  subtitle: 'Corporate solar EPC, rooftop installation, O&M, and clean energy consulting',
  description:
    'A professional solar company website for residential, commercial, and industrial buyers who want clear proposals, trusted delivery, and long-term support.',
  phone: import.meta.env.VITE_PHONE_NUMBER || import.meta.env.VITE_WHATSAPP_NUMBER || 'Phone number',
  email: 'Email address',
  address: 'Address line',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '',
  whatsappMessage:
    'Hi S4 Solar Solutions, I would like a rooftop solar consultation and a portfolio walk-through.',
  adminPassword: import.meta.env.VITE_ADMIN_PASSWORD || 'admin123'
};

export const stats = [
  { value: '500+', label: 'Solar installations' },
  { value: '15+', label: 'Years of expertise' },
  { value: '300+', label: 'Happy customers' },
  { value: '8+', label: 'Service locations' }
];

export const services = [
  {
    title: 'Rooftop Solar EPC',
    text: 'End-to-end EPC delivery for homes, offices, factories, schools, and institutions with clear execution and handover.'
  },
  {
    title: 'Residential Solar',
    text: 'Space-efficient solar systems for households that want lower bills, better energy control, and long-term savings.'
  },
  {
    title: 'Commercial & Industrial',
    text: 'High-yield solar plants for factories, offices, warehouses, hospitals, schools, and hospitality properties.'
  },
  {
    title: 'Subsidy Assistance',
    text: 'Guidance for state and central subsidy workflows, documentation, approvals, and net-metering coordination.'
  },
  {
    title: 'O&M Services',
    text: 'Preventive maintenance, monitoring, cleaning support, breakdown support, and periodic health checks.'
  },
  {
    title: 'Consultancy & Audits',
    text: 'Shade studies, load analysis, savings projections, feasibility reports, and system sizing for upgrades.'
  },
  {
    title: 'EV Charging Readiness',
    text: 'Solar-ready electrical planning for homes and fleets with future-ready load management.'
  },
  {
    title: 'Safety Systems',
    text: 'Lightning arrestors, earthing, cable protection, and quality-tested components for long-term reliability.'
  },
  {
    title: 'Solar Water Heaters',
    text: 'Efficient hot-water solutions that lower electric loads and fit into a wider clean-energy plan.'
  },
  {
    title: 'Home Inverter Packages',
    text: 'Reliable backup options for households that need uninterrupted power alongside solar savings.'
  },
  {
    title: 'CCTV & Automation',
    text: 'Add-on security and automation integrations for homes, offices, and commercial campuses.'
  },
  {
    title: 'Stainless Steel Water Tanks',
    text: 'Durable utility upgrades that pair well with modern residential and institutional projects.'
  }
];

export const processSteps = [
  {
    title: 'Consultation & Site Survey',
    text: 'We begin by understanding your energy requirements, analysing your electricity usage, inspecting your roof, and recommending the most suitable solar solution.'
  },
  {
    title: 'Customized System Design',
    text: 'Our engineers calculate the required system capacity, prepare the panel layout, estimate the project cost, and provide a customized proposal.'
  },
  {
    title: 'Approvals & Installation',
    text: 'We handle documentation, subsidy assistance (if applicable), mounting structure installation, solar panel installation, inverter setup, electrical connections, testing, and commissioning.'
  },
  {
    title: 'After-Sales Support',
    text: 'Our support continues even after installation with system monitoring, preventive maintenance, technical support, and warranty assistance.'
  }
];

export const whyChoose = [
  'Experienced team with site survey, design, and execution capabilities.',
  'Premium solar components, Grade-1 materials, and safety-led installation practices.',
  'Customized residential, commercial, industrial, and on-grid solar solutions.',
  'Transparent pricing, fast installation, and clear proposal-based decision making.',
  'Government subsidy assistance, long-term warranty support, and preventive maintenance.',
  'Trusted after-sales service and responsive customer support after commissioning.'
];

export const solarSolutions = [
  {
    title: 'Residential Solar Systems',
    summary:
      'Designed for homeowners who want dependable savings, a neat rooftop finish, and a system that is easy to understand and manage.',
    applications: 'Independent houses, villas, apartment rooftops, and family homes.',
    benefits: [
      'High-efficiency solar panels',
      'Lower electricity bills',
      'Long service life',
      'Low-maintenance operation',
      'Warranty-backed performance'
    ],
    cta: 'Get Quote'
  },
  {
    title: 'Commercial Solar Systems',
    summary:
      'Built for businesses that need predictable energy costs, strong visual presentation, and a professional implementation partner.',
    applications: 'Offices, schools, hotels, retail buildings, and commercial campuses.',
    benefits: [
      'Improved energy savings',
      'Better daytime usage match',
      'Quality-tested components',
      'Reduced operating expenses',
      'Structured support plan'
    ],
    cta: 'Contact Us'
  },
  {
    title: 'Industrial Solar Systems',
    summary:
      'Large-capacity projects for high-demand sites where reliability, safety, and disciplined project execution matter most.',
    applications: 'Factories, warehouses, processing plants, and production facilities.',
    benefits: [
      'High-yield generation',
      'Grade-1 materials',
      'Corrosion-resistant structures',
      'Long life performance',
      'Project-level warranty support'
    ],
    cta: 'Get Quote'
  },
  {
    title: 'On-Grid Solar Systems',
    summary:
      'A practical choice for customers who want to stay connected to the grid while offsetting consumption with solar generation.',
    applications: 'Homes and businesses with net metering or grid-connected billing plans.',
    benefits: [
      'Grid support when needed',
      'Lower monthly bills',
      'Simple monitoring',
      'Efficient system sizing',
      'Stable long-term savings'
    ],
    cta: 'Contact Us'
  },
  {
    title: 'Off-Grid and Hybrid Systems',
    summary:
      'Backup-focused systems for sites that need battery storage, energy independence, or a balanced mix of solar and grid power.',
    applications: 'Remote homes, backup-critical spaces, and properties with irregular grid supply.',
    benefits: [
      'Power during outages',
      'Battery-backed energy',
      'Flexible system design',
      'Reduced dependency on the grid',
      'Future-ready expansion'
    ],
    cta: 'Enquiry Now'
  }
];

export const whySolarNow = [
  {
    title: 'Rising electricity tariffs',
    text: 'Solar helps customers control operating costs by generating power during the hours when buildings need it most.'
  },
  {
    title: 'Long asset life',
    text: 'Modern panels and inverter systems are built for long-term performance when the right products and installation practices are used.'
  },
  {
    title: 'Low maintenance ownership',
    text: 'A well-designed solar plant needs only scheduled cleaning, health checks, and responsive support to keep performing well.'
  }
];

export const installationJourney = [
  {
    title: 'Site Visit & Consultation',
    text: 'We understand the requirement, review electricity usage, and inspect the roof or site before recommending the right configuration.',
    points: ['Understand customer requirements', 'Check electricity usage', 'Roof inspection']
  },
  {
    title: 'System Design',
    text: 'Our team calculates capacity, plans the panel layout, estimates cost, and prepares a final proposal with practical clarity.',
    points: ['Calculate required capacity', 'Panel placement planning', 'Cost estimation', 'Final proposal']
  },
  {
    title: 'Approvals & Installation',
    text: 'We support documentation, manage installation work, and complete testing and commissioning with a disciplined workflow.',
    points: [
      'Documentation assistance',
      'Government and subsidy support',
      'Mounting structure installation',
      'Panel and inverter installation',
      'Electrical connections',
      'Testing and commissioning'
    ]
  },
  {
    title: 'After Sales Support',
    text: 'Our support continues after handover through monitoring, maintenance, and warranty assistance whenever needed.',
    points: ['System monitoring', 'Preventive maintenance', 'Customer support', 'Warranty assistance']
  }
];

export const qualityCards = [
  {
    title: 'ISO Certified Products',
    text: 'Panels, inverters, and accessories are selected from established brands and verified supply chains.'
  },
  {
    title: '24×7 Service Support',
    text: 'Our dedicated support team is available around the clock to assist with maintenance requests, technical issues, and emergency service whenever you need us.'
  },
  {
    title: 'Premium Components',
    text: 'We build systems around dependable components that support stable output and easier maintenance.'
  },
  {
    title: 'High Efficiency Solar Panels',
    text: 'Higher-efficiency modules help maximize generation on available roof area and improve project economics.'
  },
  {
    title: 'Grade-1 Quality Materials',
    text: 'Grade-1 materials and documented installation checks help reduce avoidable site issues after commissioning.'
  },
  {
    title: 'Corrosion Resistant Mounting Structures',
    text: 'Durable mounting structures are built for harsh weather and long service life across varied project sites.'
  },
  {
    title: 'Long Life Performance',
    text: 'The system is designed for consistent output over the long term with practical support and regular maintenance.'
  },
  {
    title: 'Industry Standard Safety Practices',
    text: 'We follow safe work procedures, quality checks, and electrical best practices at every project stage.'
  }
];

export const qualityHighlights = qualityCards.map((item) => item.title);

export const trustBadges = [
  'ISO Certified Products',
  '100% Customer Satisfaction',
  'Grade-1 Quality Materials',
  'Expert Engineers',
  'Certified Technicians',
  '24/7 Customer Support',
  'Reliable After Sales Service',
  'Professional Installation'
];

export const maintenanceServices = [
  'Preventive Maintenance',
  'Annual Maintenance',
  'Performance Monitoring',
  'System Health Check',
  'Cleaning Support',
  'Fault Diagnosis',
  'Quick Complaint Resolution',
  'Warranty Support',
  'Spare Parts Availability',
  'Emergency Service'
];

export const expertTeam = [
  'Experienced Solar Engineers',
  'Certified Installation Technicians',
  'Electrical Experts',
  'Site Survey Specialists',
  'Quality Inspection Team',
  'Dedicated Customer Support Team'
];

export const seoTopics = [
  'Solar Panel Installation',
  'Residential Solar Solutions',
  'Commercial Solar Systems',
  'Industrial Solar Projects',
  'Rooftop Solar Installation',
  'Solar Maintenance Services',
  'Solar EPC Company',
  'On-Grid Solar Systems'
];

export const testimonials = [
  {
    quote:
      'The team handled our rooftop project end-to-end and kept the site tidy, fast, and professional.',
    name: 'Client One',
    label: 'Placeholder testimonial'
  },
  {
    quote:
      'Their savings estimate, approvals support, and commissioning process were exactly what we needed.',
    name: 'Client Two',
    label: 'Placeholder testimonial'
  },
  {
    quote:
      'We liked the balance of good design, strong hardware choices, and responsive after-sales support.',
    name: 'Client Three',
    label: 'Placeholder testimonial'
  }
];

export const resources = [
  {
    title: 'How net metering works',
    text: 'Understand how exported solar units offset your grid consumption and reduce monthly bills.'
  },
  {
    title: 'Subsidy checklist',
    text: 'A practical checklist for documents, approvals, and customer-side information we usually request.'
  },
  {
    title: 'Panel technology guide',
    text: 'Compare mono, mono-PERC, half-cut, and bifacial modules for the right rooftop use case.'
  },
  {
    title: 'Maintenance basics',
    text: 'Simple habits that keep the system clean, efficient, and ready for the long haul.'
  }
];

export const locations = [
  'Kottayam',
  'Kochi',
  'Kollam',
  'Trivandrum',
  'Kozhikode',
  'Palakkad',
  'Kannur',
  'Kasaragod',
  'Bangalore',
  'Coimbatore',
  'Tirunelveli',
  'Maharashtra'
];

export const careers = [
  {
    title: 'Solar Design Engineer',
    text: 'Create layouts, BOQs, and feasibility studies for residential and commercial rooftop projects.'
  },
  {
    title: 'Site Supervisor',
    text: 'Coordinate installations, quality checks, and safe execution on active project sites.'
  },
  {
    title: 'Customer Support Executive',
    text: 'Handle inquiries, service tickets, and client follow-ups with clear communication.'
  }
];

export const portfolioSeed = portfolioSeedData;

export const getWhatsappLink = (message = siteConfig.whatsappMessage) =>
  siteConfig.whatsappNumber ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}` : '#';

export const getCallLink = (number = siteConfig.phone) => {
  const normalizedNumber = `${number}`.replace(/[^\d+]/g, '');
  return normalizedNumber ? `tel:${normalizedNumber}` : '#';
};

export const portfolioStorageKey = 's4-solar-portfolio';
export const adminAuthKey = 's4-solar-admin-auth';

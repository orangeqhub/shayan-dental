import { images } from './images';

export const homeServices = [
  {
    id: 'invisalign',
    title: 'Invisalign® Clear Aligners',
    image: images.invisalign,
    description:
      'Virtually invisible clear aligners — including Spark aligners — for discreet, comfortable smile correction.',
  },
  {
    id: 'advanced-braces',
    title: 'Advanced Braces Treatment',
    image: images.metalBraces,
    description:
      'Modern braces with Damon system and mini implants for efficient, precise tooth movement.',
  },
  {
    id: 'smile-design',
    title: 'Smile Design',
    image: images.smileDesign,
    description:
      'Digital smile planning to visualize and achieve balanced, natural-looking aesthetic results.',
  },
  {
    id: 'growth-modification',
    title: 'Growth Modification Therapy',
    image: images.pediatric,
    description:
      'Guided jaw development treatments to correct growth patterns and improve facial harmony.',
  },
  {
    id: 'consultation',
    title: 'Orthodontic Consultation',
    image: images.consultation,
    description:
      'Comprehensive evaluation with digital scanning and a personalized treatment roadmap.',
  },
  {
    id: 'smile-correction',
    title: 'Smile Correction',
    image: images.smileCorrection,
    description:
      'Tailored orthodontic plans to correct alignment and enhance your natural smile.',
  },
];

export const allServices = [
  {
    id: 'invisalign',
    title: 'Invisalign® Clear Aligners',
    image: images.invisalign,
    description:
      'Clear aligners that straighten teeth discreetly and comfortably — no metal wires, just confident smiles.',
    highlights: ['Spark Aligners'],
    icon: 'invisalign',
  },
  {
    id: 'advanced-braces',
    title: 'Advanced Braces Treatment',
    image: images.metalBraces,
    description:
      'State-of-the-art braces systems for reliable, efficient alignment with reduced treatment time.',
    highlights: ['Damon System', 'Mini Implants'],
    icon: 'braces',
  },
  {
    id: 'smile-design',
    title: 'Smile Design',
    image: images.smileDesign,
    description:
      'Digital smile planning to visualize and achieve your ideal facial balance and aesthetics.',
    icon: 'smile',
  },
  {
    id: 'smile-makeovers',
    title: 'Smile Makeovers',
    image: images.smileMakeover,
    description:
      'Complete smile transformations combining orthodontic techniques for a renewed, confident appearance.',
    icon: 'makeover',
  },
  {
    id: 'growth-modification',
    title: 'Growth Modification Therapy',
    image: images.pediatric,
    description:
      'Orthopedic appliances and guided treatments to influence jaw growth and correct skeletal imbalances.',
    icon: 'growth',
  },
  {
    id: 'consultation',
    title: 'Orthodontic Consultation',
    image: images.consultation,
    description:
      'One-on-one evaluation with clinical assessment, digital scanning, and a personalized treatment plan.',
    icon: 'consultation',
  },
  {
    id: 'digital-planning',
    title: 'Digital Treatment Planning',
    image: images.digitalTreatmentPlanning,
    description:
      'Advanced 3D imaging and digital workflows for precise diagnosis and predictable treatment outcomes.',
    icon: 'digital',
  },
  {
    id: 'early-orthodontic',
    title: 'Early Orthodontic Treatment',
    image: images.earlyOrthodonticTreatment,
    description:
      'Interceptive care for children to address developing issues early and simplify future treatment.',
    icon: 'pediatric',
  },
  {
    id: 'adult-orthodontics',
    title: 'Adult Orthodontics',
    image: images.adultOrtho,
    description:
      'Flexible orthodontic solutions for adults seeking a healthier, more confident smile at any age.',
    icon: 'adult',
  },
  {
    id: 'space-management',
    title: 'Space Management',
    image: images.biteCorrection,
    description:
      'Maintaining or regaining space in the dental arch to guide proper eruption and alignment.',
    icon: 'space',
  },
  {
    id: 'retainers',
    title: 'Retainers & Follow-up Care',
    image: images.retainers,
    description:
      'Custom retainers and scheduled follow-ups to protect your results and ensure long-term stability.',
    icon: 'retainer',
  },
  {
    id: 'preventive',
    title: 'Preventive Orthodontic Care',
    image: images.preventiveCare,
    description:
      'Proactive monitoring and early intervention to prevent complex alignment problems before they develop.',
    icon: 'preventive',
  },
  {
    id: 'teeth-alignment',
    title: 'Teeth Alignment Solutions',
    image: images.ceramicBraces,
    description:
      'Comprehensive options to straighten crooked, crowded, or spaced teeth for improved function and aesthetics.',
    icon: 'alignment',
  },
  {
    id: 'customized-treatment',
    title: 'Customized Orthodontic Treatment',
    image: images.customizedOrthodonticTreatment,
    description:
      'Fully personalized treatment plans tailored to your unique dental needs, lifestyle, and smile goals.',
    icon: 'customized',
  },
  {
    id: 'smile-correction',
    title: 'Smile Correction',
    image: images.smileCorrection,
    description:
      'Targeted orthodontic correction to fix misalignment, bite issues, and aesthetic concerns for a healthier smile.',
    icon: 'smile',
  },
];

export const footerServices = allServices.map(({ id, title, highlights }) => ({
  id,
  title,
  highlights: highlights ?? [],
}));

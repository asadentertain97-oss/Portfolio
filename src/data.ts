import { Project, Skill, Service, ExperienceItem, Testimonial, GalleryItem, FAQItem } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Aura Dining Stationery & Identity',
    description: 'High-end corporate business card design and matching brand identity suite customized for Aura Dining, showcasing 3D embossed gold foil on premium matte black cardstock.',
    image: '/src/assets/images/aura_dining_business_card_1779952431774.png',
    category: 'logo',
    tags: ['Logo Design', 'Branding', 'Mockup', 'Stationery'],
    liveUrl: '#logo-gallery'
  },
  {
    id: '2',
    title: 'Bright Future Home Instructor Flyer',
    description: 'Modern, high-impact marketing and promotional flyer designed for a home tuition provider, sporting custom green-themed layouts and educational vectors.',
    image: '/src/assets/images/home_instructor_flyer_1779952640395.png',
    category: 'print',
    tags: ['Flyer Design', 'Print Layout', 'Branding', 'Education'],
    liveUrl: '#print-gallery'
  },
  {
    id: '3',
    title: 'Corporate Brand Identity Kit',
    description: 'Full-scale brand visual guidelines comprising monogram logos, standardized business stationery, custom patterns, and guidelines.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    category: 'branding',
    tags: ['Corporate', 'Logo System', 'Visual Guide', 'Illustrator'],
    liveUrl: '#branding-gallery'
  },
  {
    id: '4',
    title: 'Business Brochure Design',
    description: 'Foldable tri-fold and multi-page professional company brochures designed with a modern Swiss-style layout.',
    image: '/src/assets/images/regenerated_image_1779955075777.jpg',
    category: 'print',
    tags: ['Brochure', 'Print Layout', 'InDesign', 'Corporate Visuals'],
    liveUrl: '#print-gallery'
  },
  {
    id: '5',
    title: 'AD Foods Menu Design',
    description: 'High-impact commercial frozen & fast-food flyer custom-designed for the Pakistani culinary brand AD Foods, balancing dark themes with flame aesthetics.',
    image: '/src/assets/images/ad_foods_menu_1779950135558.png',
    category: 'print',
    tags: ['Menu Design', 'Flyer Layout', 'Brand Identity', 'Illustrator'],
    liveUrl: '#menu-gallery'
  },
  {
    id: '6',
    title: 'Holistic Melatonin Gummy',
    description: 'Sleek, high-contrast container label and 3D bottle mockup designed for a premium wellness supplement brand, optimized for studio lighting.',
    image: '/src/assets/images/gummy_melatonina_packaging_1779949848538.png',
    category: 'packaging',
    tags: ['Gummy Bottle', 'Label Design', '3D Mockup', 'Photoshop'],
    liveUrl: '#packaging-gallery'
  },
  {
    id: '7',
    title: 'Event Poster Design',
    description: 'Bold, typography-led cyberpunk themed music concert posters featuring neon visuals, layered masking, and high impact layout.',
    image: '/src/assets/images/regenerated_image_1779955195256.png',
    category: 'print',
    tags: ['Flyers', 'Events', 'Visual Storytelling', 'Photoshop'],
    liveUrl: '#poster-gray'
  },
  {
    id: '8',
    title: 'DaVinci Resolve Video Editing Course',
    description: 'High-converting, hyper-clickable masterclass course thumbnail designed for DaVinci Resolve, highlighting structured course modules and neon contrast graphics.',
    image: '/src/assets/images/davinci_course_thumbnail_1779953870714.png',
    category: 'digital',
    tags: ['Thumbnail Design', 'Clickable Layout', 'Digital Art', 'Photoshop'],
    liveUrl: '#thumbnail-show'
  }
];

export const SKILLS: Skill[] = [
  { name: 'Adobe Photoshop', level: 95, category: 'creative', iconName: 'Image', colorClass: 'from-blue-600 to-indigo-500' },
  { name: 'Adobe Illustrator', level: 90, category: 'creative', iconName: 'PenTool', colorClass: 'from-amber-500 to-orange-400' },
  { name: 'Canva Pro', level: 98, category: 'creative', iconName: 'Sparkles', colorClass: 'from-purple-500 to-pink-500' },
  { name: 'Branding Design', level: 92, category: 'specialized', iconName: 'Briefcase', colorClass: 'from-cyan-500 to-teal-400' },
  { name: 'Social Media Design', level: 96, category: 'specialized', iconName: 'Share2', colorClass: 'from-pink-500 to-rose-400' },
  { name: 'Logo Design', level: 94, category: 'specialized', iconName: 'Activity', colorClass: 'from-violet-600 to-purple-400' },
  { name: 'Print Design', level: 85, category: 'technical', iconName: 'Printer', colorClass: 'from-emerald-500 to-green-400' },
  { name: 'UI/UX Concepts', level: 80, category: 'technical', iconName: 'Layout', colorClass: 'from-indigo-500 to-cyan-400' }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp1',
    role: 'Freelance Graphic Designer',
    company: 'Global Digital Brands & Ad agencies',
    period: 'Jan 2025 - Present',
    description: 'Designed highly compelling brand graphics, high-converting social media marketing materials, and visual concepts for corporate clients globally. Successfully managed 40+ client pipelines, improving click-rates on digital channels and delivering assets on strict timelines.',
    skills: ['Brand Concept', 'Vector Assets', 'Social Campaigning', 'Graphic Layout']
  },
  {
    id: 'exp2',
    role: 'Creative Brand Designer',
    company: 'AD CREATIVE Studio',
    period: 'Jul 2024 - Dec 2025',
    description: 'Developed complete corporate brand identity systems, brand guidelines books, and typography packages. Designed packaging mockups and business stationery, working directly with manufacturers to ensure professional material printing results.',
    skills: ['Corporate Guidelines', 'Illustrator Masterclass', '3D Packaging', 'Print Standard']
  },
  {
    id: 'exp3',
    role: 'Social Media Design Specialist',
    company: 'Creative Media Buzz Inc.',
    period: 'May 2024 - Oct 2024',
    description: 'Created viral high-click YouTube thumbnails, Instagram post layouts, and interactive stories. Aligned graphics with dynamic brand typography guidelines to increase feed engagement for major digital creators with millions of views.',
    skills: ['Framer Composition', 'Color Psychology', 'Typography Systems', 'Photoshop Masking']
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Logo Design',
    description: 'Crafting unique, hyper-memorable vector logos that serve as the distinct anchor of your brand name in an over-crowded market.',
    iconName: 'Shapes',
    colorClass: 'from-cyan-500/20 to-blue-500/10 hover:border-cyan-400',
    tags: ['Minimalist', '3D Monograms', 'Corporate Vectors']
  },
  {
    title: 'Brand Identity Design',
    description: 'Creating cohesive visual systems, standards manuals, custom palettes, custom typography styles, and comprehensive stationery kits.',
    iconName: 'Target',
    colorClass: 'from-purple-500/20 to-pink-500/10 hover:border-purple-400',
    tags: ['Identity Guidelines', 'Corporate Stationery', 'Modern Typography']
  },
  {
    title: 'Social Media Post Design',
    description: 'Structuring highly converting, beautiful post collections, carousel flows, and story layouts designed for maximum user feed traction.',
    iconName: 'Instagram',
    colorClass: 'from-rose-500/20 to-pink-500/10 hover:border-rose-400',
    tags: ['High Engagement', 'Styled Carousels', 'Templates Package']
  },
  {
    title: 'Brochure & Flyer Design',
    description: 'Laying clean Swiss-style layout grids for physical brochures, product catalogs, and flyers designed for print perfection.',
    iconName: 'FileText',
    colorClass: 'from-blue-500/20 to-indigo-500/10 hover:border-blue-400',
    tags: ['Bi-fold & Tri-fold', 'Print-Ready PDF', 'Layout Composition']
  },
  {
    title: 'Packaging Design',
    description: 'Engineering stunning dieline designs, carton structures, labels, and 3D product previews that stand out on retail shelves and e-commerce stores.',
    iconName: 'Box',
    colorClass: 'from-amber-500/20 to-orange-500/10 hover:border-amber-400',
    tags: ['Retail Dielines', 'Skincare Containers', 'Organic Feel']
  },
  {
    title: 'Poster Design',
    description: 'Designing high-impact, typographic and visual posters for corporate events, film, music gigs, and advertising campaigns.',
    iconName: 'Image',
    colorClass: 'from-violet-500/20 to-purple-500/10 hover:border-violet-400',
    tags: ['Concerts & Events', 'Marketing Visuals', 'Digital Illustration']
  },
  {
    title: 'Thumbnail Design',
    description: 'Developing hyper-clickable YouTube thumbnails with bold high-contrast outlines and layout mapping to immediately scale video views and CTR.',
    iconName: 'Play',
    colorClass: 'from-emerald-500/20 to-cyan-500/10 hover:border-emerald-400',
    tags: ['CTR Optimized', 'Bold Text Overlays', 'Visual Contrast']
  },
  {
    title: 'Creative Advertising Design',
    description: 'Formulating dramatic, high-contrast creative ad banners for performance marketing campaigns (Google Ads, Facebook Ads and magazines).',
    iconName: 'Sparkles',
    colorClass: 'from-pink-500/20 to-indigo-500/10 hover:border-pink-400',
    tags: ['Campaign Optimization', 'Call-to-Action Focus', 'Retargeting Graphics']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarmad Hussain',
    role: 'CEO & Founder',
    company: 'Horizon Tech Labs',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    quote: 'Asadullah is a brilliant brand specialist! He reimagined our corporate identity program with an ultra-clean, modernized style. He had an exceptional grasp of color psychology and delivered vector assets fast.',
    rating: 5
  },
  {
    id: 't2',
    name: 'Emily Watson',
    role: 'Head of Growth',
    company: 'Bloom Skincare',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    quote: 'The packaging design Asadullah created for our facial serum bottles completely transformed our brand appearance on Instagram. Our customer unboxings went through the roof! Highly recommend his precise typography eye.',
    rating: 5
  },
  {
    id: 't3',
    name: 'Zane Malik',
    role: 'Creator & Host',
    company: 'The Zane Tech Show (1M+ Subs)',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    quote: 'We hired Asadullah to restructure our entire video thumbnail strategy. After launching his designs, our YouTube click-through rate (CTR) immediately climbed from 4.1% to 8.7%! His graphic contrast choices are spectacular.',
    rating: 5
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Elite Brand Logo Collection',
    category: 'Logo Design',
    image: '/src/assets/images/logo_showcase_grid_1779951552967.png',
    cols: 2,
    rows: 1
  },
  {
    id: 'g2',
    title: 'Minimal Skincare Bottle Packaging',
    category: 'Packaging Design',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=600',
    cols: 1,
    rows: 2
  },
  {
    id: 'g3',
    title: 'Abstract Concept Cover',
    category: 'Digital Graphic',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    cols: 1,
    rows: 1
  },
  {
    id: 'g4',
    title: 'Luxury Brand Stationary Mockup',
    category: 'Corporate Identity',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600',
    cols: 2,
    rows: 2
  },
  {
    id: 'g5',
    title: 'Neon Cyberpunk Event Flyer',
    category: 'Poster Design',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600',
    cols: 1,
    rows: 1
  },
  {
    id: 'g6',
    title: 'Bold Editorial Magazine Layout',
    category: 'Print Design',
    image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=600',
    cols: 1,
    rows: 1
  },
  {
    id: 'g7',
    title: 'Tech Monogram Vector Identity',
    category: 'Logo Design',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600',
    cols: 2,
    rows: 1
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    category: 'process',
    question: 'What does your creative design process look like?',
    answer: 'My process is divided into 4 key stages: (1) Discovery & Brief Planning to understand your goals, (2) Concept Development for visual moodboards/drafts, (3) Refinement to tweak chosen tracks, and (4) Handoff supplying all pristine vector files.'
  },
  {
    id: 'f2',
    category: 'pricing',
    question: 'How do you structure your project pricing and services?',
    answer: 'I offer flexible custom project flat rates for well-defined tasks (e.g. logo kits, custom menus) combined with recurring 10, 20, or 40-hour retainer models for ongoing weekly marketing or social creative pipelines.'
  },
  {
    id: 'f3',
    category: 'delivery',
    question: 'What professional asset and vector formats are delivered?',
    answer: 'I build strictly in professional creative software. Your deliverables package will include pristine fully-layered source files (AI, PSD, or Figma) alongside high-quality clean exports (PDF, SVG, PNG, and JPEG).'
  },
  {
    id: 'f4',
    category: 'process',
    question: 'What is the average turnaround time for custom design deliverables?',
    answer: 'Turnaround times scale with complexity. Standalone clickable thumbnails and print flyers ship within 3-5 business days, while complete corporate identity kits and luxury consumer packagings require 2-3 weeks.'
  },
  {
    id: 'f5',
    category: 'pricing',
    question: 'Is a deposit or advance upfront payment required?',
    answer: 'Yes. To secure a spot in my project calendar, a standard 50% upfront booking fee is processed upon project kick-off. The remaining 50% balance is invoiced upon your final design approval and before handoff.'
  },
  {
    id: 'f6',
    category: 'delivery',
    question: 'Do I hold full commercial usage rights over the final artwork?',
    answer: '100% Yes! Upon full project signoff and final payment approval, complete commercial rights, copyright, and global distribution ownership transfer to you for all finalized brand assets built.'
  }
];


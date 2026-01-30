// Mock data for IT Services Website

export const services = [
  {
    id: 1,
    title: "Web Development & Design",
    description: "Transform your digital presence with cutting-edge web solutions. Custom websites, web applications, and e-commerce platforms built with modern technologies.",
    icon: "Code",
    features: ["Responsive Design", "SEO Optimized", "Fast Performance", "Secure & Scalable"]
  },
  {
    id: 2,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications that deliver exceptional user experiences on iOS and Android devices.",
    icon: "Smartphone",
    features: ["iOS & Android", "Cross-Platform", "Cloud Integration", "Push Notifications"]
  },
  {
    id: 3,
    title: "AI Chatbots & Automation",
    description: "Intelligent conversational AI that engages customers 24/7, automates support, and drives conversions.",
    icon: "Bot",
    features: ["Natural Language Processing", "Multi-Channel", "24/7 Support", "Smart Learning"]
  },
  {
    id: 4,
    title: "AI Voice Call Systems",
    description: "Revolutionize customer communication with AI-powered voice systems that handle calls intelligently and efficiently.",
    icon: "Phone",
    features: ["Voice Recognition", "Natural Conversations", "Call Analytics", "Multi-Language"]
  },
  {
    id: 5,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migration services to power your business growth and digital transformation.",
    icon: "Cloud",
    features: ["AWS/Azure/GCP", "Auto-Scaling", "High Availability", "Cost Optimization"]
  },
  {
    id: 6,
    title: "Digital Transformation",
    description: "End-to-end digital transformation consulting to modernize your business operations and technology stack.",
    icon: "Zap",
    features: ["Strategy & Planning", "Process Automation", "Legacy Modernization", "Tech Consulting"]
  }
];

export const faqs = [
  {
    question: "What services do you offer?",
    answer: "We offer comprehensive IT services including web development, mobile app development, AI chatbots, AI voice systems, cloud solutions, and complete digital transformation services."
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on complexity. A standard website takes 2-4 weeks, mobile apps 6-12 weeks, and enterprise solutions 3-6 months. We provide detailed timelines during consultation."
  },
  {
    question: "Do you provide ongoing support?",
    answer: "Yes! We offer comprehensive maintenance and support packages to ensure your applications run smoothly. Our team is available 24/7 for critical issues."
  },
  {
    question: "What technologies do you work with?",
    answer: "We work with the latest technologies including React, Node.js, Python, AI/ML frameworks, cloud platforms (AWS, Azure, GCP), and mobile development frameworks."
  },
  {
    question: "Can you integrate AI into existing systems?",
    answer: "Absolutely! We specialize in integrating AI capabilities into existing systems, including chatbots, voice systems, automation, and intelligent analytics."
  }
];

export const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'fr', name: 'French', nativeName: 'Français' }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    company: "TechFlow Inc.",
    text: "Their AI chatbot increased our customer engagement by 300%. Exceptional work!",
    rating: 5
  },
  {
    id: 2,
    name: "Marcus Johnson",
    company: "Global Ventures",
    text: "The web application they built is blazing fast and our users love it.",
    rating: 5
  },
  {
    id: 3,
    name: "Priya Sharma",
    company: "InnovateCorp",
    text: "Best decision we made. Their team delivered beyond our expectations.",
    rating: 5
  }
];

export const stats = [
  { number: "500+", label: "Projects Delivered" },
  { number: "98%", label: "Client Satisfaction" },
  { number: "50+", label: "Countries Served" },
  { number: "24/7", label: "Support Available" }
];

// Mock chat responses for AI FAQ bot
export const mockChatResponses = {
  default: "Thanks for your question! Our team specializes in cutting-edge IT solutions. How can I help you today?",
  pricing: "Our pricing is customized based on project scope and requirements. Contact us for a free consultation and detailed quote.",
  timeline: "Project timelines depend on complexity. We typically deliver websites in 2-4 weeks, apps in 6-12 weeks. Let's discuss your specific needs!",
  technologies: "We work with the latest technologies including React, Node.js, Python, AI/ML frameworks, AWS, Azure, and more.",
  contact: "You can reach us through the contact form below or email us directly. We respond within 24 hours!"
};

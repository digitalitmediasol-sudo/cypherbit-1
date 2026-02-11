
import React from 'react';
import { 
  Code2, 
  Smartphone, 
  Globe, 
  Database, 
  Cpu, 
  Palette, 
  Users, 
  Zap, 
  Lock, 
  Handshake 
} from 'lucide-react';
import { Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Software Development',
    description: 'Scalable, secure, and robust custom software built to power enterprise-level operations.',
    icon: 'Code2'
  },
  {
    id: 's2',
    title: 'Web & Mobile Apps',
    description: 'High-performance applications delivering seamless user experiences across all digital touchpoints.',
    icon: 'Smartphone'
  },
  {
    id: 's3',
    title: 'Cloud Solutions',
    description: 'Strategic cloud integration and management to ensure your infrastructure scales with your growth.',
    icon: 'Database'
  },
  {
    id: 's4',
    title: 'AI & Data Products',
    description: 'Intelligent, data-driven solutions using machine learning to provide actionable business insights.',
    icon: 'Cpu'
  },
  {
    id: 's5',
    title: 'UI/UX Design',
    description: 'User-centric design philosophies that combine stunning visuals with intuitive functionality.',
    icon: 'Palette'
  },
  {
    id: 's6',
    title: 'Enterprise Platforms',
    description: 'Bespoke internal tools and platforms designed to streamline complex business workflows.',
    icon: 'Globe'
  }
];

export const VALUE_PROPS = [
  {
    title: 'Experienced Team',
    description: 'Our passionate innovators and tech experts bring years of industry-leading experience.',
    icon: 'Users'
  },
  {
    title: 'Tailored Solutions',
    description: 'We don\'t believe in one-size-fits-all. Every line of code is written with your goals in mind.',
    icon: 'Zap'
  },
  {
    title: 'Secure Architecture',
    description: 'Security isn\'t an afterthought; it\'s baked into every layer of our development process.',
    icon: 'Lock'
  },
  {
    title: 'Strategic Partnerships',
    description: 'We act as an extension of your team, providing long-term support and growth strategies.',
    icon: 'Handshake'
  }
];

export const PORTFOLIO = [
  {
    id: 'p1',
    title: 'FinTech Nexus',
    category: 'Enterprise Platform',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    description: 'A secure transaction engine processing millions of daily requests.'
  },
  {
    id: 'p2',
    title: 'HealthSync AI',
    category: 'AI Solutions',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
    description: 'Machine learning platform for predictive patient diagnostics.'
  },
  {
    id: 'p3',
    title: 'SkyLine Retail',
    category: 'Web & Mobile',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    description: 'Next-gen e-commerce experience with augmented reality features.'
  }
];

export const ICONS: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-8 h-8 text-brand-400" />,
  Smartphone: <Smartphone className="w-8 h-8 text-brand-400" />,
  Globe: <Globe className="w-8 h-8 text-brand-400" />,
  Database: <Database className="w-8 h-8 text-brand-400" />,
  Cpu: <Cpu className="w-8 h-8 text-brand-400" />,
  Palette: <Palette className="w-8 h-8 text-brand-400" />,
  Users: <Users className="w-6 h-6 text-brand-300" />,
  Zap: <Zap className="w-6 h-6 text-brand-300" />,
  Lock: <Lock className="w-6 h-6 text-brand-300" />,
  Handshake: <Handshake className="w-6 h-6 text-brand-300" />
};

import {
  Bluetooth,
  BrainCircuit,
  Gauge,
  Layers,
  ShieldCheck,
  Smartphone,
  TabletSmartphone,
  Bot,
} from 'lucide-react'
import type { ExpertiseItem, IconComponent, NavItem } from '../types'

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const rotatingTitles = [
  'React Native Developer',
  'Mobile Application Engineer',
  'Android / Kotlin Developer',
  'AI & IoT Developer',
]

export const featureCards: { title: string; description: string; icon: IconComponent }[] = [
  {
    title: 'Mobile Engineering',
    description: 'Building scalable Android and iOS applications using React Native and native technologies.',
    icon: Smartphone,
  },
  {
    title: 'AI & Innovation',
    description:
      'Integrating AI-powered chat, intelligent recommendations and image-based AI workflows into mobile applications.',
    icon: BrainCircuit,
  },
  {
    title: 'BLE & IoT Solutions',
    description:
      'Developing connected mobile experiences with BLE communication, IoT integrations and OTA firmware updates.',
    icon: Bluetooth,
  },
]

export const aboutInfo = [
  { label: 'Name', value: 'Yash Kumar' },
  { label: 'Location', value: 'Bengaluru, India' },
  { label: 'Qualification', value: 'B.Tech in Computer Science Engineering' },
  { label: 'University', value: 'Rajasthan Technical University' },
  { label: 'Graduation', value: '2023' },
  { label: 'CGPA', value: '8.7/10' },
]

export const stats = [
  { value: '5 Years', label: 'Professional Experience' },
  { value: 'Android & iOS', label: 'Mobile Platforms' },
  { value: 'AI', label: 'Intelligent Integrations' },
  { value: 'BLE / IoT', label: 'Connected Solutions' },
]

export const expertise: ExpertiseItem[] = [
  {
    title: 'Cross-Platform Mobile Development',
    description: 'React Native and TypeScript apps shipped to Google Play and the Apple App Store.',
    icon: TabletSmartphone,
  },
  {
    title: 'Native Android Development',
    description: 'Kotlin and Android SDK work including offline-first sync and background processing.',
    icon: Layers,
  },
  {
    title: 'AI-Powered Mobile Solutions',
    description: 'AI chat, product recommendations, streaming responses and image-based queries.',
    icon: Bot,
  },
  {
    title: 'BLE & IoT Integration',
    description: 'BLE communication with IoT and wearable devices, plus OTA firmware updates.',
    icon: Bluetooth,
  },
  {
    title: 'Secure API & Authentication',
    description: 'Azure AD/MSAL, Axios-based REST integrations, secure communication and mTLS.',
    icon: ShieldCheck,
  },
  {
    title: 'Mobile Performance Optimization',
    description: 'React Native upgrades, New Architecture, Hermes, debugging and stability improvements.',
    icon: Gauge,
  },
]

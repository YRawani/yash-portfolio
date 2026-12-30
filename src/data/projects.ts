import type { Project, ProjectFilterId } from '../types'

export const projectFilters: { id: ProjectFilterId; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'mobile', label: 'Mobile Applications' },
  { id: 'iot', label: 'IoT & Wearables' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'commerce', label: 'E-commerce & Booking' },
  { id: 'web', label: 'Web Development' },
]

export function matchesFilter(project: Project, filter: ProjectFilterId): boolean {
  if (filter === 'all') return true
  if (filter === 'mobile' || filter === 'web') return project.kind === filter
  return project.tags.includes(filter)
}

export const projects: Project[] = [
  {
    id: 'ansell-guardian',
    name: 'AnsellGUARDIAN',
    category: 'Enterprise Mobile Application',
    kind: 'mobile',
    tags: ['iot'],
    description:
      'An enterprise-grade mobile application developed using React Native and TypeScript, featuring enterprise authentication, AI-powered product assistance, intelligent recommendations, secure API integrations and advanced mobile capabilities.',
    features: [
      'Enterprise authentication with Azure AD/MSAL.',
      'AI-powered product assistance and conversational features.',
      'Dynamic product recommendations and image-based AI workflows.',
      'Secure enterprise REST API integrations.',
      'Firebase Crashlytics and force-update functionality.',
    ],
    technologies: ['React Native', 'TypeScript', 'Redux', 'Azure AD/MSAL', 'Firebase', 'AI Integration', 'BLE', 'IoT'],
    contribution:
      'Architected and developed the mobile application from project inception through production deployment, including authentication, state management, API integration and AI-powered features.',
    mockup: 'enterprise',
  },
  {
    id: 'deliverando',
    name: 'Deliverando',
    category: 'Native Android / Logistics',
    kind: 'mobile',
    tags: [],
    description:
      'Native Android application focused on logistics and delivery workflows, featuring offline-first functionality, local database synchronization, background processing and Android platform compatibility.',
    features: [
      'Logistics and delivery workflows.',
      'Offline-first functionality.',
      'Local database synchronization.',
      'Background processing.',
      'Compatibility with newer Android platform requirements.',
    ],
    technologies: ['Kotlin', 'Android SDK', 'Offline-first Architecture', 'Local Database'],
    contribution:
      'Developed native Android functionality in Kotlin, implemented offline-first sync and background processing, and worked on platform compatibility and code-quality improvements.',
    mockup: 'logistics',
  },
  {
    id: 'petpro',
    name: 'PetPro',
    category: 'E-commerce / Booking / Social Networking',
    kind: 'mobile',
    tags: ['commerce'],
    description:
      'React Native application combining pet-related e-commerce, booking and social networking features with authentication, API integrations and secure payment gateway workflows.',
    features: [
      'Pet service booking.',
      'Pet product e-commerce.',
      'Social networking for pet owners.',
      'Payment gateway integration.',
      'User authentication and API integration.',
    ],
    technologies: ['React Native', 'TypeScript', 'Redux', 'REST APIs', 'Payment Gateway'],
    contribution:
      'Developed the application, built reusable components, implemented Redux-based state management, REST API integration, authentication flows and payment gateway workflows.',
    mockup: 'ecommerce',
  },
  {
    id: 'allodoc',
    name: 'Allodoc',
    category: 'Healthcare Mobile Application',
    kind: 'mobile',
    tags: ['healthcare'],
    description:
      'Healthcare and service-based mobile application with authentication, Google Maps, video calling, REST API integration and payment functionality. The platform is organised into four major modules: Doctor, Patient, Pathlab and Pharmacy.',
    features: [
      'Four major modules: Doctor, Patient, Pathlab and Pharmacy.',
      'Video calling functionality.',
      'Healthcare workflows across the modules.',
      'Payment gateway integration.',
      'Authentication, REST API integration and Google Maps.',
    ],
    technologies: ['React Native', 'JavaScript', 'REST APIs', 'Google Maps', 'Video Calling', 'Payment Gateway'],
    contribution:
      'Developed and maintained the application, built reusable UI components, integrated REST APIs, Google Maps, video calling and payment gateway, and handled debugging and performance improvements.',
    mockup: 'healthcare',
  },
  {
    id: 'inteliforz-motion',
    name: 'Inteliforz Motion Series',
    category: 'Wearable Technology | IoT | Mobile Application',
    kind: 'mobile',
    tags: ['iot'],
    description:
      'An IoT-based wearable technology solution designed to track hand movements and activity-related data using a wearable device. The collected information is synchronized with a mobile application, allowing users to monitor their activity through daily, weekly and monthly dashboards.',
    features: [
      'Wearable device connectivity.',
      'Bluetooth and Wi-Fi connectivity options.',
      'Activity data synchronization.',
      'Daily, weekly and monthly activity dashboards.',
      'User and administrative account management.',
      'FAQ and support functionality.',
      'Notification functionality.',
      'OTA firmware update support.',
    ],
    technologies: ['React Native', 'BLE', 'IoT', 'Native Modules', 'OTA Firmware Updates'],
    contribution:
      'Developed and maintained mobile application functionality, integrated BLE communication with wearable devices, worked on activity data synchronization and supported IoT and OTA firmware update workflows.',
    mockup: 'wearable',
  },
  {
    id: 'nefwseller',
    name: 'Nefwseller',
    category: 'Food Truck Management | Location-Based Application',
    kind: 'mobile',
    tags: [],
    description:
      'A mobile application designed to help food truck owners schedule and manage their trucks across different locations using location-based functionality.',
    features: [
      'Food truck scheduling.',
      'Location-based management.',
      'Google Maps integration.',
      'Mobile application workflows.',
    ],
    technologies: ['React Native', 'Redux', 'Axios', 'React Navigation', 'Google Maps'],
    contribution: 'Contributed to mobile application development and location-based application functionality.',
    mockup: 'foodtruck',
  },
  {
    id: 'thedressexpress',
    name: 'Thedressexpress',
    category: 'Laundry Services | Booking Application',
    kind: 'mobile',
    tags: ['commerce'],
    description:
      'A mobile application designed to make laundry service booking convenient by allowing users to book and manage laundry-related services through a mobile interface.',
    features: [
      'Laundry service booking.',
      'User-friendly booking workflows.',
      'Service management functionality.',
      'Mobile application interface.',
    ],
    technologies: ['React Native', 'Redux', 'Axios', 'React Navigation'],
    contribution: 'Contributed to React Native application development, UI implementation and application workflows.',
    mockup: 'laundry',
  },
  {
    id: 'courier-management',
    name: 'Courier Management Website',
    category: 'Web Development | Logistics',
    kind: 'web',
    tags: [],
    description:
      'A courier booking and management website designed to handle courier pickups and deliveries across different locations, with Google Maps integration.',
    features: [
      'Courier booking and management.',
      'Pickup and delivery handling across locations.',
      'Google Maps integration.',
      'Responsive interface with reusable components.',
    ],
    technologies: ['React.js', 'Redux', 'Axios', 'React Router', 'JavaScript', 'HTML', 'CSS', 'Node.js'],
    contribution:
      'Developed courier and logistics management web features using React.js, built responsive interfaces and reusable components, and integrated backend REST APIs.',
    mockup: 'web',
  },
]

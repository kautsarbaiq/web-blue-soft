export type ProjectScene = 'machine' | 'warehouse' | 'transport' | 'agent' | 'community' | 'erp'

export interface Project {
  id: string
  name: string
  field: string
  description: string
  highlights: string[]
  scene: ProjectScene
  /** Highlight colour; dark enough for white text. */
  tone: string
}

export const projects: Project[] = [
  {
    id: 'industrial-iot',
    name: 'Industrial IoT Solutions',
    field: 'Smart manufacturing',
    description:
      'Connects machines through edge gateways to a cloud platform for live OEE, predictive maintenance alerts and energy analytics.',
    highlights: ['OEE & uptime', 'Predictive maintenance', 'Edge gateways'],
    scene: 'machine',
    tone: '#1A66F0',
  },
  {
    id: 'forklift-fleet',
    name: 'Forklift Fleet Management',
    field: 'Warehouse & industrial fleets',
    description:
      'Live visibility of every forklift on site: location, utilisation, impact alerts and operator behaviour, with maintenance scheduling and geofenced zones.',
    highlights: ['Live map & playback', 'Geofencing', 'Driver scoring'],
    scene: 'warehouse',
    tone: '#C2580A',
  },
  {
    id: 'transport-gps',
    name: 'Transport Management System & GPS Telematics',
    field: 'Logistics & fleet operations',
    description:
      'Order booking, load planning, dispatch and freight billing in one system, with multi-brand GPS trackers feeding live positions, sensor readings and instant alerts.',
    highlights: ['Load planning & dispatch', 'Live GPS tracking', 'Freight billing'],
    scene: 'transport',
    tone: '#0B7F68',
  },
  {
    id: 'agentic-ai',
    name: 'Agentic AI & Chatbots',
    field: 'HR, travel, property & customer service',
    description:
      'AI agents that do more than answer: they look up your systems, take the next step and confirm the result, then hand over to a person when needed.',
    highlights: ['Connected to your systems', 'Takes action, not just replies', 'Human hand-over'],
    scene: 'agent',
    tone: '#6B45D9',
  },
  {
    id: 'smart-community',
    name: 'Smart Residential Community Management',
    field: 'Property technology',
    description:
      'Gated-community platform with smart access, visitor passes, a resident app, CCTV links and billing for maintenance fees and facility bookings.',
    highlights: ['QR visitor passes', 'Resident app', 'Facility billing'],
    scene: 'community',
    tone: '#B8326F',
  },
  {
    id: 'erp',
    name: 'ERP Development & Customization',
    field: 'Custom ERP & Odoo',
    description:
      'Modular ERP covering finance, inventory, HR and sales. Built from scratch or tailored on Odoo, with data migration, integrations, training and support.',
    highlights: ['Custom modules', 'Data migration', 'Third-party integrations'],
    scene: 'erp',
    tone: '#1C6E9E',
  },
]

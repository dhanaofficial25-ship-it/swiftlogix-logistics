/**
 * SwiftLogix Logistics Portal - Core TypeScript Declarations
 */

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  accessToken?: string;
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  location: string;
  status: 'pending' | 'dispatched' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'exception';
  description: string;
}

export interface Shipment {
  id: string; // The Tracking Number (e.g., SLX-9874-AB)
  customerId?: string;
  customerName: string;
  pickupLocation: string;
  deliveryLocation: string;
  cargoType: string;
  weight: number; // in kg
  serviceType: 'express' | 'standard' | 'saver';
  status: 'pending' | 'dispatched' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'exception';
  estimatedDelivery: string;
  currentLat: number;
  currentLng: number;
  routeCoordinates: [number, number][]; // Line segments showing shipment route
  history: TimelineEvent[];
  cost: number;
  timestamp: string;
}

export interface QuoteRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  pickupLocation: string;
  deliveryLocation: string;
  cargoType: string;
  weight: number;
  volume?: number; // m3
  serviceType: 'express' | 'standard' | 'saver';
  estimatedCost: number;
  status: 'pending' | 'approved' | 'booked';
  timestamp: string;
}

export interface FleetItem {
  id: string;
  name: string;
  type: 'Heavy Truck' | 'Cargo Van' | 'Delivery Drone' | 'Freight Train' | 'Ocean Vessel' | 'Cargo Jet';
  capacity: string;
  licensePlate: string;
  status: 'active' | 'in_maintenance' | 'transit';
  fuelEfficiency: string;
  image: string;
  description: string;
}

export interface CareerJob {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string; // e.g., 'Full-time', 'Contract'
  experience: string;
  description: string;
  requirements: string[];
}

export interface CareerApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  name: string;
  email: string;
  phone: string;
  resumeUrl?: string;
  experienceSummary: string;
  coverLetter: string;
  status: 'pending' | 'reviewed' | 'interview' | 'rejected';
  timestamp: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Logistics' | 'Supply Chain' | 'Tech' | 'Maritime' | 'Eco-friendly';
  author: string;
  date: string;
  image: string;
  readTime: string;
}

export interface ChatMessage {
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

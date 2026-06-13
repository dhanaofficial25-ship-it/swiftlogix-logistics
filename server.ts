import express from "express";
import path from "path";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;
if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini API initialized successfully.");
  } catch (error) {
    console.error("Failed to initialize Gemini API:", error);
  }
} else {
  console.log("Gemini API Key missing or default. AI chatbot will run in simulated smart mode.");
}

// ----------------- JSON DATA STORE INITIALIZATION -----------------
const DATA_FILE = path.join(process.cwd(), "db_store.json");

interface DBStore {
  users: any[];
  shipments: any[];
  quotes: any[];
  fleet: any[];
  careers: any[];
  applications: any[];
  blogs: any[];
}

const defaultStore: DBStore = {
  users: [
    {
      id: "usr-01",
      name: "John Doe",
      email: "user@swiftlogix.com",
      password: "password123", // For mock auth
      role: "customer"
    },
    {
      id: "usr-admin",
      name: "Global Ops Administrator",
      email: "admin@swiftlogix.com",
      password: "password123", // For mock auth
      role: "admin"
    }
  ],
  shipments: [
    {
      id: "SLX-8012-US",
      customerName: "Acme Electronics Corp",
      customerId: "usr-01",
      pickupLocation: "Los Angeles Port, CA",
      deliveryLocation: "Dallas Distribution Center, TX",
      cargoType: "High-Density Semiconductors",
      weight: 12500,
      serviceType: "express",
      status: "in_transit",
      estimatedDelivery: "2026-06-16T18:00:00Z",
      currentLat: 33.742,
      currentLng: -106.180,
      routeCoordinates: [
        [33.742, -118.261], // LA
        [33.520, -112.074], // Phoenix
        [33.742, -106.180], // Current (New Mexico)
        [32.776, -96.797]   // Dallas
      ],
      cost: 4850,
      timestamp: "2026-06-12T08:30:00Z",
      history: [
        {
          id: "ev-1",
          timestamp: "2026-06-12T09:00:00Z",
          location: "Los Angeles Port, CA",
          status: "pending",
          description: "Shipment registered, container assigned and manifested."
        },
        {
          id: "ev-2",
          timestamp: "2026-06-12T14:30:00Z",
          location: "Los Angeles Port, CA",
          status: "dispatched",
          description: "Departed Port Facility via Double-Stack Rail Partner."
        },
        {
          id: "ev-3",
          timestamp: "2026-06-13T06:15:00Z",
          location: "Tucson Rail Yard, AZ",
          status: "in_transit",
          description: "Routine inspection passed. Carrier crew swap completed."
        }
      ]
    },
    {
      id: "SLX-2490-EU",
      customerName: "Global Pharmaceuticals Gmbh",
      customerId: "usr-01",
      pickupLocation: "Frankfurt Cargo Terminal (FRA), Germany",
      deliveryLocation: "Le Havre Marine Port, France",
      cargoType: "Temperature-Controlled Vaccines",
      weight: 1200,
      serviceType: "express",
      status: "delivered",
      estimatedDelivery: "2026-06-12T15:00:00Z",
      currentLat: 49.494,
      currentLng: 0.101,
      routeCoordinates: [
        [50.033, 8.570], // Frankfurt
        [48.856, 2.352], // Paris
        [49.494, 0.101]  // Le Havre
      ],
      cost: 3200,
      timestamp: "2026-06-11T05:00:00Z",
      history: [
        {
          id: "ev-01",
          timestamp: "2026-06-11T06:00:00Z",
          location: "Frankfurt Air Cargo Terminal",
          status: "dispatched",
          description: "Cold-chain secure container loaded onto refrigerated express van."
        },
        {
          id: "ev-02",
          timestamp: "2026-06-11T21:00:00Z",
          location: "Paris Gateway Logistics",
          status: "in_transit",
          description: "GPS tracked temperature -3.2°C (nominal). Driver rest break."
        },
        {
          id: "ev-03",
          timestamp: "2026-06-12T14:48:00Z",
          location: "Le Havre Marine Port, France",
          status: "delivered",
          description: "Signature received. Refrigerated cargo successfully transferred to vaccine container ship."
        }
      ]
    },
    {
      id: "SLX-5211-AS",
      customerName: "John Doe",
      customerId: "usr-01",
      pickupLocation: "Shanghai Pudong Cargo Hub, China",
      deliveryLocation: "Sydney Kingsford Airport, Australia",
      cargoType: "Consumer Tech Equipment",
      weight: 450,
      serviceType: "saver",
      status: "dispatched",
      estimatedDelivery: "2026-06-18T12:00:00Z",
      currentLat: 31.144,
      currentLng: 121.808,
      routeCoordinates: [
        [31.144, 121.808], // Shanghai Pudong
        [-33.946, 151.177]  // Sydney Airport
      ],
      cost: 1420,
      timestamp: "2026-06-13T01:00:00Z",
      history: [
        {
          id: "ev-51",
          timestamp: "2026-06-13T02:30:00Z",
          location: "Shanghai Pudong, China",
          status: "pending",
          description: "Cargo packaged and cleared by export customs."
        },
        {
          id: "ev-52",
          timestamp: "2026-06-13T07:00:00Z",
          location: "Shanghai Pudong Terminal 2",
          status: "dispatched",
          description: "Placed on holding area. Queued for standard cargo loading."
        }
      ]
    }
  ],
  quotes: [
    {
      id: "QT-5034",
      name: "Mark Johnson",
      email: "mjohnson@techbuild.org",
      phone: "+1 415-883-9921",
      pickupLocation: "Seattle Port Terminal, WA",
      deliveryLocation: "Salt Lake City Warehouse, UT",
      cargoType: "Rack Servers & Server Chassis",
      weight: 3400,
      volume: 12,
      serviceType: "standard",
      estimatedCost: 1850,
      status: "approved",
      timestamp: "2026-06-12T14:22:11Z"
    },
    {
      id: "QT-5035",
      name: "Elena Rostova",
      email: "elena@vostokgoods.eu",
      phone: "+49 172-883210",
      pickupLocation: "Rotterdam Marine Port, Netherlands",
      deliveryLocation: "Munich Industrial Park, Germany",
      cargoType: "Organic Food Products",
      weight: 8500,
      volume: 24,
      serviceType: "express",
      estimatedCost: 3100,
      status: "pending",
      timestamp: "2026-06-12T23:45:00Z"
    }
  ],
  fleet: [
    {
      id: "FL-101",
      name: "Titan XL-400 Super Freighter",
      type: "Heavy Truck",
      capacity: "25 Metric Tons",
      licensePlate: "CA-983D-SLX",
      status: "transit",
      fuelEfficiency: "7.2 mpg",
      image: "heavy_truck_titan",
      description: "Class 8 heavy-haul semi-trailer truck featuring advanced driver assistance, custom cold-chain insulation, and real-time fuel optimizing telemetry."
    },
    {
      id: "FL-102",
      name: "Stellar Jet B747-8F Cargo",
      type: "Cargo Jet",
      capacity: "140 Metric Tons",
      licensePlate: "N982SL-AIR",
      status: "active",
      fuelEfficiency: "2.8 kg/km",
      image: "cargo_jet",
      description: "Dedicated intercontinental heavy jet freighter with fully nose-loading capabilities, climate-controlled sub-compartments, and trans-oceanic autonomy features."
    },
    {
      id: "FL-103",
      name: "Cruiser Oceanic Giant",
      type: "Ocean Vessel",
      capacity: "18,000 TEU",
      licensePlate: "IMO 9781122",
      status: "transit",
      fuelEfficiency: "38 tons/day",
      image: "ocean_freight_vessel",
      description: "Ultra Large Container Vessel serving Trans-Pacific trade lanes. Engineered with an eco-designed bow and high-efficiency hybrid propulsion system."
    },
    {
      id: "FL-104",
      name: "Rapid Transit EV-800",
      type: "Cargo Van",
      capacity: "3.5 Metric Tons",
      licensePlate: "NY-0221-SLX",
      status: "active",
      fuelEfficiency: "1.2 kWh/mile",
      image: "cargo_van_ev",
      description: "Full-electric zero-emission city sprinter van optimized for last-mile logistics, automatic route scheduling, and smart keyless compartment entry."
    }
  ],
  careers: [
    {
      id: "job-01",
      title: "Interstate Heavy Truck Captain (CDL-A)",
      department: "Road Logistics Operations",
      location: "Houston, TX Hub (Hybrid Logistics)",
      type: "Full-time",
      experience: "3+ Years Driving",
      description: "We are seeking safety-first elite drivers to pilot modern smart-truck carriers across the central transportation corridors. SwiftLogix offers top-tier mileage rates, modern fleets, and excellent medical perks.",
      requirements: [
        "Valid CDL Class A license with endorsements",
        "Clean DMV record with zero infractions last 3 years",
        "Experience operating telematics-enabled heavy vehicles",
        "Passing screening checks and drug test protocol"
      ]
    },
    {
      id: "job-02",
      title: "Terminal Dispatch Coordinator",
      department: "Air Cargo & Freight Planning",
      location: "Chicago O'Hare (ORD) Hub",
      type: "Full-time",
      experience: "2+ Years in Air Cargo",
      description: "Coordinate load manifestations, carrier routes, and real-time dispatch systems for heavy air freighters. You will oversee critical scheduling interfaces and coordinate with ground operations teams.",
      requirements: [
        "Familiarity with aviation cargo scheduling and documentation",
        "Robust problem-solving capacity under dynamic airport constraints",
        "Experienced in logistics CRM tools (Cargowise, SAP, or proprietary systems)",
        "Stellar communication and leadership skills"
      ]
    },
    {
      id: "job-03",
      title: "Global Supply Chain Account Lead",
      department: "Accounts & Client Care",
      location: "London Regional Office, UK",
      type: "Full-time",
      experience: "5+ Years Relationship Management",
      description: "Guide enterprise healthcare, retail, and tech conglomerates through complex custom shipping agreements. You will curate supply chain paths and optimize transport cost calculations.",
      requirements: [
        "Bachelor's degree in Supply Chain, International Business, or similar",
        "Proven success handling enterprise corporate accounts >$1M annually",
        "Deep knowledge of multi-modal routing, customs tariffs, and maritime law"
      ]
    }
  ],
  applications: [],
  blogs: [
    {
      id: "bg-01",
      title: "Charting Green Paths: The Electrification of Last-Mile Delivery",
      excerpt: "How SwiftLogix is transforming urban logistics with the deployment of our custom rapid EV-sprinters and localized consolidation centers.",
      content: "As cities worldwide enforce stricter carbon regulation and localized low-emission boundaries, logistics companies face a structural pivot. Last-mile carrier services account for nearly 29% of urban particulate emissions. In this deep dive, we explore how SwiftLogix is scaling a 100% full-electric light vehicle fleet. We cover our localized micro-consolidation hubs that load EV-vans in outer radii, routing algorithms that minimize braking energy, and the financial returns of adopting electric drivetrains over fossil counterparts.",
      category: "Eco-friendly",
      author: "Director of Sustainable Logistics",
      date: "June 11, 2026",
      image: "blog_green_logistics",
      readTime: "6 min read"
    },
    {
      id: "bg-02",
      title: "The Semiconductor Logistics Puzzle: Escaping the Supply Choke",
      excerpt: "Advanced cargo temperature controls and dynamic multi-modal rail routing to dodge coastal port bottlenecks.",
      content: "Extreme semiconductor sensitivities require ultra-stable humidity and temperature locks. A single thermal cycle can invalidate over a million dollars worth of wafer components. By orchestrating a hybrid Air-to-Double-Rail strategy, SwiftLogix bypasses heavily backlogged maritime ports on the West Coast. This article outlines the telemetry setups of our climate chambers and explains how custom railway swaps are arranged on active trans-continental routes to shrink transit down by as much as eight business days.",
      category: "Supply Chain",
      author: "Head of Tech Cargo Division",
      date: "June 08, 2026",
      image: "blog_semiconductor",
      readTime: "9 min"
    },
    {
      id: "bg-03",
      title: "Predictive Analytics in Global Trucking Yards",
      excerpt: "Leveraging machine learning to predict container dwell times and avoid high demurrage charges.",
      content: "Containers sitting idle in marine yards incur massive, preventable cost penalties. Demurrage and detention fees pile up when container pickups slip. Through predictive yard analytics (PYA), SwiftLogix gauges custom-clearance dwell times using historical congestion and port labor schedules. This lets dispatchers summon drivers to terminal gates the exact minute cargo clears status, driving our dwell cost down by an industry-leading 34%.",
      category: "Tech",
      author: "V.P. of Logistics Tech",
      date: "May 29, 2026",
      image: "blog_analytics",
      readTime: "5 min"
    }
  ]
};

// Check and seed DB
function getDB(): DBStore {
  if (!fs.existsSync(DATA_FILE)) {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(defaultStore, null, 2));
      console.log("Database seeded successfully.");
      return defaultStore;
    } catch (e) {
      console.error("Error creating database file:", e);
      return defaultStore;
    }
  } else {
    try {
      const data = fs.readFileSync(DATA_FILE, "utf-8");
      return JSON.parse(data);
    } catch (e) {
      console.error("Error reading database, utilizing memory backup:", e);
      return defaultStore;
    }
  }
}

function writeDB(data: DBStore) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  } catch (e) {
    console.error("Error writing database to disk:", e);
  }
}

// Ensure database is initialized
const db = getDB();

// ----------------- API GATEWAY ROUTES -----------------

// Authentication APIs
app.post("/api/auth/register", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email and password are required." });
  }

  const currentDb = getDB();
  const existingUser = currentDb.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existingUser) {
    return res.status(400).json({ error: "Email is already registered." });
  }

  const newUser = {
    id: "usr-" + Math.random().toString(36).substr(2, 9),
    name,
    email: email.toLowerCase(),
    password, // Stored directly in simulation
    role: "customer"
  };

  currentDb.users.push(newUser);
  writeDB(currentDb);

  const { password: _, ...userWithoutPassword } = newUser;
  res.status(201).json({ ...userWithoutPassword, accessToken: "mock-jwt-token-" + newUser.id });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  const currentDb = getDB();
  const user = currentDb.users.find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.status(200).json({ ...userWithoutPassword, accessToken: "mock-jwt-token-" + user.id });
});

// Shipments APIs
app.get("/api/shipments", (req, res) => {
  const currentDb = getDB();
  const customerId = req.query.customerId as string;
  
  if (customerId) {
    const list = currentDb.shipments.filter(s => s.customerId === customerId);
    return res.json(list);
  }
  
  res.json(currentDb.shipments);
});

app.get("/api/shipments/:id", (req, res) => {
  const currentDb = getDB();
  const trackingId = req.params.id.trim().toUpperCase();
  const shipment = currentDb.shipments.find(s => s.id.toUpperCase() === trackingId);
  
  if (!shipment) {
    return res.status(404).json({ error: "Tracking number not found in logistics ledger. Please match format, e.g. SLX-8012-US" });
  }
  
  res.json(shipment);
});

// Create Shipment (Admin)
app.post("/api/shipments", (req, res) => {
  const shipmentData = req.body;
  
  if (!shipmentData.pickupLocation || !shipmentData.deliveryLocation || !shipmentData.customerName) {
    return res.status(400).json({ error: "Missing key routing attributes." });
  }

  const currentDb = getDB();
  const nextNumber = 1000 + currentDb.shipments.length + 1;
  const regionCode = shipmentData.deliveryLocation.includes("Germany") || shipmentData.deliveryLocation.includes("France") ? "EU" : "US";
  const newTrackingId = `SLX-${nextNumber}-${regionCode}`;

  const defaultCoordinatesMap: Record<string, [number, number]> = {
    "Los Angeles Port, CA": [33.742, -118.261],
    "Dallas Distribution Center, TX": [32.776, -96.797],
    "Seattle Port Terminal, WA": [47.606, -122.332],
    "Salt Lake City Warehouse, UT": [40.760, -111.890],
    "Miami Sea Terminal, FL": [25.774, -80.191],
    "Boston Air Logistics, MA": [42.360, -71.058],
    "Shanghai Pudong Cargo Hub, China": [31.144, 121.808],
    "Sydney Kingsford Airport, Australia": [-33.946, 151.177],
    "Frankfurt Cargo Terminal (FRA), Germany": [50.033, 8.570],
    "Munich Industrial Park, Germany": [48.135, 11.582],
    "Le Havre Marine Port, France": [49.494, 0.101],
    "Paris Gateway Logistics, France": [48.856, 2.352],
  };

  const getCoord = (loc: string): [number, number] => {
    for (const key of Object.keys(defaultCoordinatesMap)) {
      if (loc.toLowerCase().includes(key.split(",")[0].toLowerCase().trim())) {
        return defaultCoordinatesMap[key];
      }
    }
    return [39.8283, -98.5795]; // Default center US
  };

  const pCoord = getCoord(shipmentData.pickupLocation);
  const dCoord = getCoord(shipmentData.deliveryLocation);

  const newShipment = {
    id: newTrackingId,
    customerId: shipmentData.customerId || "usr-01",
    customerName: shipmentData.customerName,
    pickupLocation: shipmentData.pickupLocation,
    deliveryLocation: shipmentData.deliveryLocation,
    cargoType: shipmentData.cargoType || "Standard Freight Cargo",
    weight: Number(shipmentData.weight) || 1000,
    serviceType: shipmentData.serviceType || "standard",
    status: shipmentData.status || "pending",
    estimatedDelivery: shipmentData.estimatedDelivery || new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    currentLat: pCoord[0],
    currentLng: pCoord[1],
    routeCoordinates: [pCoord, dCoord],
    cost: Number(shipmentData.cost) || 1200,
    timestamp: new Date().toISOString(),
    history: [
      {
        id: "ev-" + Math.random().toString(36).substr(2, 5),
        timestamp: new Date().toISOString(),
        location: shipmentData.pickupLocation,
        status: "pending",
        description: "Cargo registered and route computed by SwiftLogix Ops System."
      }
    ]
  };

  currentDb.shipments.unshift(newShipment);
  writeDB(currentDb);
  res.status(201).json(newShipment);
});

// Update Shipment Status / Append History Event (Admin)
app.put("/api/shipments/:id", (req, res) => {
  const trackingId = req.params.id.toUpperCase();
  const { status, eventLocation, eventDescription, currentLat, currentLng } = req.body;

  const currentDb = getDB();
  const index = currentDb.shipments.findIndex(s => s.id.toUpperCase() === trackingId);
  if (index === -1) {
    return res.status(404).json({ error: "Shipment not found." });
  }

  const shipment = currentDb.shipments[index];
  if (status) shipment.status = status;
  if (currentLat) shipment.currentLat = Number(currentLat);
  if (currentLng) shipment.currentLng = Number(currentLng);

  if (eventLocation && eventDescription) {
    shipment.history.push({
      id: "ev-" + Math.random().toString(36).substr(2, 5),
      timestamp: new Date().toISOString(),
      location: eventLocation,
      status: status || shipment.status,
      description: eventDescription
    });
  }

  // Update current location coordinates on route progression if status is changed to delivered
  if (status === "delivered") {
    const endCoord = shipment.routeCoordinates[shipment.routeCoordinates.length - 1];
    shipment.currentLat = endCoord[0];
    shipment.currentLng = endCoord[1];
    shipment.history.push({
      id: "ev-delivered-final",
      timestamp: new Date().toISOString(),
      location: shipment.deliveryLocation,
      status: "delivered",
      description: "Delivered to final recipient safely. Cargo handover completed."
    });
  }

  currentDb.shipments[index] = shipment;
  writeDB(currentDb);
  res.json(shipment);
});

app.delete("/api/shipments/:id", (req, res) => {
  const trackingId = req.params.id.toUpperCase();
  const currentDb = getDB();
  const initialLen = currentDb.shipments.length;
  currentDb.shipments = currentDb.shipments.filter(s => s.id.toUpperCase() !== trackingId);
  
  if (currentDb.shipments.length === initialLen) {
    return res.status(404).json({ error: "Shipment not found." });
  }
  
  writeDB(currentDb);
  res.json({ success: true, message: `Shipment ${trackingId} removed successfully from mainledger.` });
});

// Quotes APIs
app.get("/api/quotes", (req, res) => {
  const currentDb = getDB();
  res.json(currentDb.quotes);
});

// Submit/Calculate Quote estimation
app.post("/api/quotes", (req, res) => {
  const { name, email, phone, pickupLocation, deliveryLocation, cargoType, weight, volume, serviceType } = req.body;

  if (!name || !email || !pickupLocation || !deliveryLocation) {
    return res.status(400).json({ error: "Please fill required fields (Name, Email, Locations)." });
  }

  // Calculate pricing based on realistic logistics pricing framework:
  // Base cost + (weight * rate) + service multiplier
  const baseRates: Record<string, number> = {
    express: 2.2,
    standard: 1.1,
    saver: 0.7
  };

  const serviceMultiplier = baseRates[serviceType as 'express' | 'standard' | 'saver'] || 1.0;
  const cargoWeight = Number(weight) || 50;
  const cargoVolume = Number(volume) || 1;

  // Simulate routing distance lookup
  const distanceMultiplier = (pickupLocation.length + deliveryLocation.length) * 15; // mock mileage
  const calculatedCost = Math.round((250 + (cargoWeight * 0.45) + (cargoVolume * 35) + distanceMultiplier) * serviceMultiplier);

  const currentDb = getDB();
  const newQuote = {
    id: "QT-" + Math.floor(5000 + Math.random() * 5000),
    name,
    email,
    phone,
    pickupLocation,
    deliveryLocation,
    cargoType,
    weight: cargoWeight,
    volume: cargoVolume,
    serviceType: serviceType || "standard",
    estimatedCost: calculatedCost,
    status: "pending",
    timestamp: new Date().toISOString()
  };

  currentDb.quotes.unshift(newQuote);
  writeDB(currentDb);
  res.status(201).json(newQuote);
});

app.put("/api/quotes/:id/status", (req, res) => {
  const quoteId = req.params.id;
  const { status } = req.body;
  const currentDb = getDB();
  const index = currentDb.quotes.findIndex(q => q.id === quoteId);
  
  if (index === -1) {
    return res.status(404).json({ error: "Quote not found." });
  }

  currentDb.quotes[index].status = status;
  writeDB(currentDb);
  res.json(currentDb.quotes[index]);
});

// Fleet APIs
app.get("/api/fleet", (req, res) => {
  const currentDb = getDB();
  res.json(currentDb.fleet);
});

// Careers apply APIs
app.get("/api/careers", (req, res) => {
  const currentDb = getDB();
  res.json(currentDb.careers);
});

app.get("/api/careers/applications", (req, res) => {
  const currentDb = getDB();
  res.json(currentDb.applications);
});

app.post("/api/careers/apply", (req, res) => {
  const { jobId, jobTitle, name, email, phone, experienceSummary, coverLetter } = req.body;
  if (!jobId || !name || !email) {
    return res.status(400).json({ error: "Missing required application attributes." });
  }

  const currentDb = getDB();
  const newApplication = {
    id: "app-" + Math.random().toString(36).substr(2, 9),
    jobId,
    jobTitle: jobTitle || "Unlisted Role",
    name,
    email,
    phone,
    experienceSummary: experienceSummary || "",
    coverLetter: coverLetter || "",
    status: "pending",
    timestamp: new Date().toISOString()
  };

  currentDb.applications.unshift(newApplication);
  writeDB(currentDb);
  res.status(201).json({ success: true, application: newApplication });
});

// Blog posts
app.get("/api/blogs", (req, res) => {
  const currentDb = getDB();
  res.json(currentDb.blogs);
});

// Contact Form endpoint
app.post("/api/contact", (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email and message are required." });
  }
  // Store or simulate logistics CRM receiving a lead
  console.log(`Logistics Lead Created - Name: ${name}, Email: ${email}, Msg: ${message}`);
  res.json({ success: true, message: "Thank you for reaching out! A SwiftLogix Logistics Captain responds within 2 hours." });
});

// ----------------- INTELLIGENT GEMINI LOGISTICS ADVISOR -----------------
app.post("/api/gemini/chat", async (req, res) => {
  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required." });
  }

  const defaultSystemInstruction = `
You are the interactive 'SwiftLogix AI Logistics Advisor'—a highly competent logistics planning expert.
The user is talking to you via the live chat widget on the premium corporate website of 'SwiftLogix Logistics'.
SwiftLogix offers premier global transportation solutions:
- Air Freight (fastest, temperature-controlled, intercontinental shipments)
- Ocean Freight (cost-effective cargo container vessels, bulk haulage)
- Road Freight (interstate heavy-truck fleets, last-mile electric sprinter vans)
- Warehousing (hazardous material logs, smart cooling chambers, dwell optimization)
- Express Delivery (last-mile rapid dispatch)

Rules:
1. Always be objective, professional, highly polite, and speak with extreme clarity.
2. If requested to estimate shipping costs, provide a quick formulaic range or direct advice based on:
   - Express services: roughly $2.2 per kg.
   - Standard freight road: roughly $1.1 per kg.
   - Sea saver service: roughly $0.7 per kg.
3. Suggest the perfect freight type if they explain their cargo (e.g. recommend Air Freight for temperature sensitive items like pharmaceuticals or semiconductors).
4. Integrate website navigation clues when relevant (e.g., "You can easily submit a detailed formal quote request on our \"Request Quote\" tab or track package details directly using \"Shipment Tracking\"").
5. Be concise and neat in your formatting. Do not output raw Markdown folders or file path information. Keep text friendly and elite.
`;

  if (ai) {
    try {
      // Build correct history structure compliant with Gemini SDK
      const contentsParts: any[] = [];
      
      if (history && Array.isArray(history)) {
        history.forEach((h: any) => {
          contentsParts.push({
            role: h.sender === 'user' ? 'user' : 'model',
            parts: [{ text: h.text }]
          });
        });
      }

      // Add the final active message
      contentsParts.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contentsParts,
        config: {
          systemInstruction: defaultSystemInstruction,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "I am processing that logistics inquiry. Let me look closer into our transport ledger.";
      res.json({ text: replyText });
    } catch (e: any) {
      console.error("Gemini runtime error, falling back:", e);
      // Fallback response with beautiful, smart predefined local response rules if model key fails
      const backupText = simulateSmartAgent(message);
      res.json({ text: backupText });
    }
  } else {
    // Local simulation logic returning accurate corporate logistics help
    const backupText = simulateSmartAgent(message);
    res.json({ text: backupText });
  }
});

function simulateSmartAgent(message: string): string {
  const msg = message.toLowerCase();
  if (msg.includes("track") || msg.includes("where is my") || msg.includes("slx-")) {
    return "I can help with shipment tracking! Simply head over to our 'Shipment Tracking' section of the website and insert your Tracking ID (e.g., 'SLX-8012-US' or 'SLX-2490-EU'). You'll see real-time updates and latitude/longitude coordinates on our interactive map immediately!";
  }
  if (msg.includes("quote") || msg.includes("price") || msg.includes("cost") || msg.includes("how much")) {
    return "To calculate a certified logistics cost estimation, we recommend using our integrated 'Request Quote' portal. It evaluates pickup/delivery hubs, container weights, and computes costs instantly (Standard freight starts at roughly $1.10/kg; Air Express sits around $2.20/kg). Would you like me to walk you through completing the quote request?";
  }
  if (msg.includes("apply") || msg.includes("job") || msg.includes("carrier") || msg.includes("work") || msg.includes("hire")) {
    return "Excellent! SwiftLogix is actively hiring CDL-A Heavy Truck Captains, dispatchers, and accounts leads. Visit our 'Careers' portal, view open positions, and apply online in seconds. Our global HR team responds to all applications within 48 business hours.";
  }
  if (msg.includes("air") || msg.includes("plane")) {
    return "Our Air Freight divisions support intercontinental cargo jets flying priority trade lane corridors. Best suited for high-value cargo, thermal vaccines, and consumer electronics requiring global speeds under 48 hours.";
  }
  if (msg.includes("sea") || msg.includes("ocean") || msg.includes("ship")) {
    return "Ocean Freight is perfect for super heavy bulk haulage, steel containers, and non-perishable freight. While transit ranges from 9 to 18 days, it remains the most carbon-friendly and cost-efficient transportation route available.";
  }
  return "Greetings! I am the SwiftLogix Logistics virtual assistant. I can guide you on scheduling Air, Ocean, or Interstate Road freight shipments, calculate custom quote estimations, or pull active telemetry tracking. How can I speed up your operations today?";
}

// ----------------- VITE ENDPOINT OR PRODUCTION STATIC SERVING -----------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Serve with Vite middleware for dev mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SwiftLogix Logistics Engine successfully booted on port ${PORT}`);
  });
}

startServer();

import React, { useState, useEffect } from 'react';
import { 
  Truck, Shield, Plane, Ship, Warehouse, Award, Users, MapPin, 
  Search, ArrowRight, CornerDownRight, CheckCircle2, AlertTriangle, 
  Clock, DollarSign, Briefcase, ChevronRight, FileText, Send, 
  MessageSquare, Sun, Moon, Phone, Globe, Calendar, Plus, 
  Trash2, User, Key, Check, ChevronDown, BarChart3, Database, Building2
} from 'lucide-react';
import { User as UserType, Shipment, QuoteRequest, FleetItem, CareerJob, CareerApplication, BlogPost, ChatMessage } from './types';

// Multi-language dictionary
const TRANSLATIONS = {
  EN: {
    heroTitle: "Fast, Reliable & Secure Global Solutions",
    heroDesc: "Powering the future of global commerce with state-of-the-art AI-driven logistics orchestration and real-time fleet management.",
    getQuote: "GET FREE QUOTE",
    trackShipment: "TRACK SHIPMENT",
    solutions: "Solutions",
    fleet: "Fleet Logistics",
    network: "Global Network",
    tracking: "Tracking Portal",
    careers: "Careers",
    blog: "Insights",
    contact: "Contact us",
    clientPortal: "CLIENT PORTAL_ACCESS",
    adminDashboard: "Admin Terminal",
    searchPlaceholder: "Enter Tracking ID (e.g. SLX-8012-US)",
    status: "Telemetry Status",
    origin: "Origin Port",
    destination: "Final Destination",
    lastLocation: "Last Checked Segment",
    readMore: "Read Insights",
    whyChoose: "Why Choose SwiftLogix"
  },
  FR: {
    heroTitle: "Solutions Globales Rapides, Fiables & Sécurisées",
    heroDesc: "Propulser l'avenir du commerce mondial grâce à une orchestration logistique de pointe pilotée par l'IA et une gestion de flotte en temps réel.",
    getQuote: "OBTENIR UN DEVIS",
    trackShipment: "SUIVRE L'EXPÉDITION",
    solutions: "Solutions",
    fleet: "Logistique de Flotte",
    network: "Réseau Global",
    tracking: "Portail de Suivi",
    careers: "Carrières",
    blog: "Actualités",
    contact: "Contactez-nous",
    clientPortal: "PORTAIL CLIENT",
    adminDashboard: "Terminal Admin",
    searchPlaceholder: "Entrez le numéro de suivi (ex. SLX-8012-US)",
    status: "État de la Télémétrie",
    origin: "Port de Départ",
    destination: "Destination Finale",
    lastLocation: "Dernier Segment Vérifié",
    readMore: "Lire les Détails",
    whyChoose: "Pourquoi Choisir SwiftLogix"
  },
  DE: {
    heroTitle: "Schnelle, zuverlässige & sichere globale Lösungen",
    heroDesc: "Die Zukunft des globalen Handels vorantreiben mit modernster KI-gesteuerter Logistik-Orchestrierung und Flottenmanagement in Echtzeit.",
    getQuote: "ZITAT ANFORDERN",
    trackShipment: "SENDUNG VERFOLGEN",
    solutions: "Lösungen",
    fleet: "Flottenlogistik",
    network: "Globales Netzwerk",
    tracking: "Tracking-Portal",
    careers: "Karriere",
    blog: "Einblicke",
    contact: "Kontakt",
    clientPortal: "KUNDENPORTAL",
    adminDashboard: "Admin-Terminal",
    searchPlaceholder: "Tracking-ID eingeben (z. B. SLX-8012-US)",
    status: "Statusmeldung",
    origin: "Herkunftshafen",
    destination: "Zielort",
    lastLocation: "Letzter Standort",
    readMore: "Beitrag lesen",
    whyChoose: "Warum SwiftLogix"
  },
  ES: {
    heroTitle: "Soluciones Globales Rápidas, Confiables y Seguras",
    heroDesc: "Potenciando el futuro del comercio mundial con orquestación logística impulsada por IA de última generación y gestión de flotas en tiempo real.",
    getQuote: "COTIZACIÓN GRATIS",
    trackShipment: "RASTREAR ENVÍO",
    solutions: "Soluciones",
    fleet: "Flota Logística",
    network: "Red Global",
    tracking: "Portal de Rastreo",
    careers: "Empleos",
    blog: "Informes",
    contact: "Contacto",
    clientPortal: "ACCESO CLIENTES",
    adminDashboard: "Panel de Control",
    searchPlaceholder: "Ingrese ID de rastreo (ej. SLX-8012-US)",
    status: "Estado de Telemetría",
    origin: "Puerto de Origen",
    destination: "Destino Final",
    lastLocation: "Último Segmento",
    readMore: "Leer Artículo",
    whyChoose: "Por qué elegir SwiftLogix"
  },
  ZH: {
    heroTitle: "高效、可靠且安全的全球物流解决方案",
    heroDesc: "凭借尖端的AI智能物流调度系统和实时车队管理技术，助力全球贸易和智慧供应链系统的未来运转。",
    getQuote: "获取免费报价",
    trackShipment: "实时物流查询",
    solutions: "物流方案",
    fleet: "运力车队",
    network: "全球网络",
    tracking: "运输查询",
    careers: "加入我们",
    blog: "前沿洞察",
    contact: "联系我们",
    clientPortal: "客户登录入口",
    adminDashboard: "后台控制台",
    searchPlaceholder: "输入运输追踪单号 (例如 SLX-8012-US)",
    status: "物流监控状态",
    origin: "起运货港",
    destination: "终点交付港",
    lastLocation: "最后更新位置",
    readMore: "阅读专栏",
    whyChoose: "为什么选择领航物流"
  }
};

export default function App() {
  const [currentTab, setCurrentTab] = useState<'home' | 'about' | 'services' | 'tracking' | 'quote' | 'fleet' | 'careers' | 'blog' | 'contact' | 'admin'>('home');
  const [lang, setLang] = useState<keyof typeof TRANSLATIONS>('EN');
  const [themeDark, setThemeDark] = useState<boolean>(true);
  
  // Custom WhatsApp Widget state
  const [whatsAppOpen, setWhatsAppOpen] = useState<boolean>(false);
  const [whatsAppMessage, setWhatsAppMessage] = useState<string>('');
  const [whatsAppAgent, setWhatsAppAgent] = useState<string>('Samantha (Air & Fast-Freight Booking)');
  
  // Data state synchronizations
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [fleet, setFleet] = useState<FleetItem[]>([]);
  const [careers, setCareers] = useState<CareerJob[]>([]);
  const [applications, setApplications] = useState<CareerApplication[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  
  // Interactive Tracker search state
  const [searchId, setSearchId] = useState<string>('SLX-8012-US');
  const [searchedShipment, setSearchedShipment] = useState<Shipment | null>(null);
  const [trackingError, setTrackingError] = useState<string>('');

  // Live Chat Widget State
  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'assistant', text: 'Hello! I am your SwiftLogix AI Advisor. How can I facilitate your shipment operations today?', timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
  ]);
  const [chatInput, setChatInput] = useState<string>('');
  const [chatLoading, setChatLoading] = useState<boolean>(false);

  // Auth Operations
  const [user, setUser] = useState<UserType | null>(null);
  const [authEmail, setAuthEmail] = useState<string>('');
  const [authPassword, setAuthPassword] = useState<string>('');
  const [authRegisterName, setAuthRegisterName] = useState<string>('');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authError, setAuthError] = useState<string>('');
  const [showAuthOverlay, setShowAuthOverlay] = useState<boolean>(false);

  // Quote Calculator states
  const [calcName, setCalcName] = useState<string>('Johnathan Sterling');
  const [calcEmail, setCalcEmail] = useState<string>('jsterling@swiftlogix.com');
  const [calcPhone, setCalcPhone] = useState<string>('+1 (415) 555-8290');
  const [calcPickup, setCalcPickup] = useState<string>('Seattle Port Terminal, WA');
  const [calcDeliver, setCalcDeliver] = useState<string>('Salt Lake City Warehouse, UT');
  const [calcCargo, setCalcCargo] = useState<string>('Industrial Parts');
  const [calcWeight, setCalcWeight] = useState<number>(3400);
  const [calcVolume, setCalcVolume] = useState<number>(12);
  const [calcService, setCalcService] = useState<'express' | 'standard' | 'saver'>('standard');
  const [calculatedQuote, setCalculatedQuote] = useState<QuoteRequest | null>(null);
  const [quoteSuccessMsg, setQuoteSuccessMsg] = useState<string>('');

  // Careers application Form State
  const [selectedJob, setSelectedJob] = useState<CareerJob | null>(null);
  const [appFormName, setAppFormName] = useState<string>('');
  const [appFormEmail, setAppFormEmail] = useState<string>('');
  const [appFormPhone, setAppFormPhone] = useState<string>('');
  const [appFormSummary, setAppFormSummary] = useState<string>('');
  const [appFormCover, setAppFormCover] = useState<string>('');
  const [appSuccess, setAppSuccess] = useState<string>('');

  // Contact Form State
  const [contactName, setContactName] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('');
  const [contactMsg, setContactMsg] = useState<string>('');
  const [contactStatus, setContactStatus] = useState<string>('');

  // Admin and Creation states
  const [adminSelectedShipment, setAdminSelectedShipment] = useState<Shipment | null>(null);
  const [newSName, setNewSName] = useState<string>('');
  const [newSPickup, setNewSPickup] = useState<string>('Los Angeles Port, CA');
  const [newSDelivery, setNewSDelivery] = useState<string>('Dallas Distribution Center, TX');
  const [newSCargo, setNewSCargo] = useState<string>('Industrial Electronics Container');
  const [newSWeight, setNewSWeight] = useState<number>(15000);
  const [newSService, setNewSService] = useState<'express' | 'standard' | 'saver'>('standard');
  const [newSCost, setNewSCost] = useState<number>(4500);

  // Admin update timeline status
  const [updateStatus, setUpdateStatus] = useState<string>('in_transit');
  const [updateLoc, setUpdateLoc] = useState<string>('');
  const [updateDesc, setUpdateDesc] = useState<string>('');

  const text = TRANSLATIONS[lang];

  // Load all foundational database states initially
  useEffect(() => {
    fetchShipments();
    fetchQuotes();
    fetchFleet();
    fetchCareers();
    fetchBlogs();
  }, []);

  // Sync searched shipment with database if live updates happen
  useEffect(() => {
    if (shipments.length > 0 && searchId) {
      const match = shipments.find(s => s.id.toUpperCase() === searchId.trim().toUpperCase());
      if (match) {
        setSearchedShipment(match);
      }
    }
  }, [shipments, searchId]);

  const fetchShipments = async () => {
    try {
      const res = await fetch('/api/shipments');
      const data = await res.json();
      setShipments(data);
      // Immediately hydrate our default display card if found
      const defaultMatch = data.find((s: Shipment) => s.id === 'SLX-8012-US');
      if (defaultMatch && !searchedShipment) {
        setSearchedShipment(defaultMatch);
      }
    } catch (e) {
      console.error("Error pulling shipping manifest:", e);
    }
  };

  const fetchQuotes = async () => {
    try {
      const res = await fetch('/api/quotes');
      const data = await res.json();
      setQuotes(data);
    } catch(e) {
       console.error("Error pulling requested quotes:", e);
    }
  };

  const fetchFleet = async () => {
    try {
      const res = await fetch('/api/fleet');
      const data = await res.json();
      setFleet(data);
    } catch (e) {
      console.error("Error pulling fleet specifications:", e);
    }
  };

  const fetchCareers = async () => {
    try {
      const res = await fetch('/api/careers');
      const data = await res.json();
      setCareers(data);
    } catch(e) {
      console.error("Error loading career nodes:", e);
    }
  };

  const fetchBlogs = async () => {
    try {
      const res = await fetch('/api/blogs');
      const data = await res.json();
      setBlogs(data);
    } catch(e) {
      console.error("Error feeding log insights:", e);
    }
  };

  const fetchApplications = async () => {
    try {
      const res = await fetch('/api/careers/applications');
      const data = await res.json();
      setApplications(data);
    } catch (e) {
      console.error("Error loading applications index:", e);
    }
  };

  // Tracking query workflow
  const handleTrackingQuery = async (idToSearch: string) => {
    if (!idToSearch) return;
    setTrackingError('');
    try {
      const res = await fetch(`/api/shipments/${idToSearch.trim()}`);
      if (!res.ok) {
        const errData = await res.json();
        setTrackingError(errData.error || "Shipment search query failed.");
        setSearchedShipment(null);
      } else {
        const data = await res.json();
        setSearchedShipment(data);
        setSearchId(data.id);
      }
    } catch (e) {
      setTrackingError("Check telemetry link or server connectivity.");
      setSearchedShipment(null);
    }
  };

  // Submit quote request
  const handleQuoteCalculation = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSuccessMsg('');
    try {
      const resp = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: calcName,
          email: calcEmail,
          phone: calcPhone,
          pickupLocation: calcPickup,
          deliveryLocation: calcDeliver,
          cargoType: calcCargo,
          weight: calcWeight,
          volume: calcVolume,
          serviceType: calcService
        })
      });
      if (resp.ok) {
        const data = await resp.json();
        setCalculatedQuote(data);
        setQuoteSuccessMsg(`Calculated! Code generated: ${data.id}. Estimated Price: $${data.estimatedCost}`);
        fetchQuotes(); // Refresh grid
      } else {
        const errorMsg = await resp.json();
        setQuoteSuccessMsg(`Failed calculation: ${errorMsg.error}`);
      }
    } catch(e) {
      setQuoteSuccessMsg("Service limits or route error.");
    }
  };

  // Job Submission Setup
  const handleJobApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;
    setAppSuccess('');
    try {
      const resp = await fetch('/api/careers/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId: selectedJob.id,
          jobTitle: selectedJob.title,
          name: appFormName,
          email: appFormEmail,
          phone: appFormPhone,
          experienceSummary: appFormSummary,
          coverLetter: appFormCover
        })
      });
      if (resp.ok) {
        setAppSuccess(`Application submitted successfully for ${selectedJob.title}! HR team will reach out to ${appFormEmail}.`);
        setAppFormName('');
        setAppFormEmail('');
        setAppFormPhone('');
        setAppFormSummary('');
        setAppFormCover('');
        setTimeout(() => {
          setSelectedJob(null);
          setAppSuccess('');
        }, 3500);
        if (user && user.role === 'admin') {
          fetchApplications();
        }
      }
    } catch(e) {
      setAppSuccess("Server connection interrupted. Please try again.");
    }
  };

  // Submit Contact Form
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactStatus('');
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: contactName, email: contactEmail, message: contactMsg })
      });
      const data = await r.json();
      if (data.success) {
        setContactStatus(data.message);
        setContactName('');
        setContactEmail('');
        setContactMsg('');
      } else {
        setContactStatus(data.error);
      }
    } catch(err) {
      setContactStatus("Operations line busy. Re-run after some interval.");
    }
  };

  // Auth Operations
  const handleAuthentication = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const endpoint = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
    const payload = authMode === 'login' 
      ? { email: authEmail, password: authPassword }
      : { name: authRegisterName, email: authEmail, password: authPassword };

    try {
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await resp.json();
      if (!resp.ok) {
        setAuthError(data.error || "Authentication failed.");
      } else {
        setUser(data);
        setShowAuthOverlay(false);
        // Clean fields
        setAuthEmail('');
        setAuthPassword('');
        setAuthRegisterName('');
        // If logged in as admin, pool all submissions immediately
        if (data.role === 'admin') {
          fetchApplications();
          setCurrentTab('admin');
        }
      }
    } catch(e) {
      setAuthError("Auth routing down.");
    }
  };

  const handleLogout = () => {
    setUser(null);
    if (currentTab === 'admin') {
      setCurrentTab('home');
    }
  };

  // Send Chat message to Gemini AI Advisor API
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = {
      sender: 'user',
      text: chatInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    const originalInput = chatInput;
    setChatInput('');
    setChatLoading(true);

    try {
      const resp = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: originalInput,
          history: messages.slice(-6) // Send recent log context safely
        })
      });
      const data = await resp.json();
      const botMsg: ChatMessage = {
        sender: 'assistant',
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (e) {
      // Fallback message
      const botMsg: ChatMessage = {
        sender: 'assistant',
        text: "I am having speed limits communicating with the parent network. For urgent rates calculation feel free to direct-call SwiftLogix line at 1-800-SWIFT-LX.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    } finally {
      setChatLoading(false);
    }
  };

  // ADMIN OPERATIONS

  // Create Shipment
  const handleAdminCreateShipment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const resp = await fetch('/api/shipments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: newSName || 'Global Delivery Guest',
          pickupLocation: newSPickup,
          deliveryLocation: newSDelivery,
          cargoType: newSCargo,
          weight: newSWeight,
          serviceType: newSService,
          cost: newSCost
        })
      });
      if (resp.ok) {
        const itemCreated = await resp.json();
        setAdminSelectedShipment(itemCreated);
        // Refresh grid
        fetchShipments();
        // Reset name
        setNewSName('');
        alert(`New cargo tracking initiated: ${itemCreated.id}`);
      }
    } catch(e) {
      console.error("Failure adding shipment ledger entry:", e);
    }
  };

  // Update Shipment Status and Append progress event
  const handleAdminUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminSelectedShipment) return;
    try {
      const resp = await fetch(`/api/shipments/${adminSelectedShipment.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: updateStatus,
          eventLocation: updateLoc || adminSelectedShipment.pickupLocation,
          eventDescription: updateDesc || `Shipment progress flagged status: ${updateStatus}`,
        })
      });
      if (resp.ok) {
        const updated = await resp.json();
        setAdminSelectedShipment(updated);
        // Clear updates inputs
        setUpdateLoc('');
        setUpdateDesc('');
        fetchShipments();
        alert(`Shipment ${updated.id} successfully updated.`);
      }
    } catch (e) {
      console.error("Failure updating shipment ledger:", e);
    }
  };

  // Delete Shipment
  const handleAdminDeleteShipment = async (trackingId: string) => {
    if (!confirm(`Are you sure you want to drop tracking label: ${trackingId}?`)) return;
    try {
      const resp = await fetch(`/api/shipments/${trackingId}`, { method: 'DELETE' });
      if (resp.ok) {
        setAdminSelectedShipment(null);
        fetchShipments();
      }
    } catch(e) {
      console.error("Ops failure trying to drop record:", e);
    }
  };

  // Approve Quote request
  const handleAdminApproveQuote = async (quoteId: string, setStatus: 'approved' | 'booked') => {
    try {
      const resp = await fetch(`/api/quotes/${quoteId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: setStatus })
      });
      if (resp.ok) {
        fetchQuotes();
      }
    } catch(e) {
      console.error("Quote state upgrade failed:", e);
    }
  };

  return (
    <div id="swiftlogix-app" className={`min-h-screen ${themeDark ? 'bg-[#0b0f19] text-slate-100' : 'bg-slate-50 text-slate-900'} font-sans flex flex-col transition-colors duration-300`}>
      
      {/* ----------------- ENTERPRISE GLOBAL NAVBAR ----------------- */}
      <nav id="app-nav" className="bg-[#0f172a] text-white px-4 md:px-6 py-3 flex items-center justify-between border-b-4 border-orange-500 shadow-xl shrink-0 sticky top-0 z-50">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentTab('home')}>
          <div className="w-10 h-10 bg-orange-500 rounded flex items-center justify-center font-black text-2xl italic text-white shadow-md">S</div>
          <div>
            <span className="text-xl md:text-2xl font-black tracking-tight block">SWIFTLOGIX<span className="text-orange-500 font-light italic text-sm">LOGISTICS</span></span>
            <span className="text-[9px] text-slate-400 font-mono tracking-widest block -mt-1">PRECISION & INTELLIGENCE</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="hidden lg:flex space-x-6 text-xs font-semibold uppercase tracking-wider items-center">
          <button onClick={() => setCurrentTab('home')} className={`transition-all hover:text-orange-400 ${currentTab === 'home' ? 'text-orange-500 underline decoration-2 underline-offset-4' : ''}`}>Solutions</button>
          <button onClick={() => setCurrentTab('about')} className={`transition-all hover:text-orange-400 ${currentTab === 'about' ? 'text-orange-500 underline decoration-2 underline-offset-4' : ''}`}>About Portal</button>
          <button onClick={() => setCurrentTab('services')} className={`transition-all hover:text-orange-400 ${currentTab === 'services' ? 'text-orange-500 underline decoration-2 underline-offset-4' : ''}`}>Our Freight</button>
          <button onClick={() => setCurrentTab('tracking')} className={`transition-all hover:text-orange-400 ${currentTab === 'tracking' ? 'text-orange-500 underline decoration-2 underline-offset-4' : ''}`}>Shipment Tracking</button>
          <button onClick={() => setCurrentTab('quote')} className={`transition-all hover:text-orange-400 ${currentTab === 'quote' ? 'text-orange-500 underline decoration-2 underline-offset-4' : ''}`}>Pricing Estimator</button>
          <button onClick={() => setCurrentTab('fleet')} className={`transition-all hover:text-orange-400 ${currentTab === 'fleet' ? 'text-orange-500 underline decoration-2 underline-offset-4' : ''}`}>Active Fleet</button>
          <button onClick={() => setCurrentTab('careers')} className={`transition-all hover:text-orange-400 ${currentTab === 'careers' ? 'text-orange-500 underline decoration-2 underline-offset-4' : ''}`}>Careers ({careers.length})</button>
          <button onClick={() => setCurrentTab('blog')} className={`transition-all hover:text-orange-400 ${currentTab === 'blog' ? 'text-orange-500 underline decoration-2 underline-offset-4' : ''}`}>Insights</button>
          <button onClick={() => setCurrentTab('contact')} className={`transition-all hover:text-orange-400 ${currentTab === 'contact' ? 'text-orange-500 underline decoration-2 underline-offset-4' : ''}`}>Contact</button>
          
          <div className="h-6 w-px bg-slate-700 mx-1"></div>

          {user && user.role === 'admin' && (
            <button onClick={() => setCurrentTab('admin')} className="text-orange-400 text-[10px] bg-slate-800 border border-orange-500 px-2 py-1 rounded hover:bg-slate-700 transition">ADMIN TERMINAL</button>
          )}
        </div>

        {/* Global Toolbar */}
        <div id="nav-controls" className="flex items-center space-x-3 text-xs">
          {/* Light/Dark Toggle */}
          <button 
            onClick={() => setThemeDark(!themeDark)} 
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-300 transition-colors"
            title="Toggle contrast mode"
          >
            {themeDark ? <Sun className="w-4 h-4 text-orange-400" /> : <Moon className="w-4 h-4 text-slate-100" />}
          </button>

          {/* Core Language Switcher */}
          <div className="relative flex items-center bg-slate-800 rounded p-1 border border-slate-700">
            <Globe className="w-3 h-3 text-slate-400 mr-1" />
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value as any)} 
              className="bg-transparent text-white border-none font-bold text-[10px] focus:outline-none cursor-pointer"
            >
              <option value="EN" className="bg-[#0f172a]">EN</option>
              <option value="FR" className="bg-[#0f172a]">FR</option>
              <option value="DE" className="bg-[#0f172a]">DE</option>
              <option value="ES" className="bg-[#0f172a]">ES</option>
              <option value="ZH" className="bg-[#0f172a]">中文</option>
            </select>
          </div>

          {/* Client Portal Authentication */}
          {user ? (
            <div className="flex items-center space-x-2 bg-slate-800 px-3 py-1.5 rounded border border-slate-700">
              <span className="hidden md:inline text-[11px] font-mono text-green-400">● {user.name}</span>
              <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-[10px] font-bold text-white px-2 py-0.5 rounded transition">
                Logout
              </button>
            </div>
          ) : (
            <button 
              onClick={() => { setShowAuthOverlay(true); setAuthError(''); }}
              className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-1.5 rounded font-black text-[11px] transition-all tracking-wider uppercase hover:shadow-orange-500/20 shadow"
            >
              {text.clientPortal}
            </button>
          )}
        </div>
      </nav>

      {/* Responsive Mobile Nav Bar */}
      <div id="mobile-tabs" className="lg:hidden bg-slate-900 border-b border-slate-800 px-2 py-2 flex gap-1 overflow-x-auto text-[10px] uppercase font-bold sticky top-[68px] z-40">
        <button onClick={() => setCurrentTab('home')} className={`px-2.5 py-1.5 shrink-0 rounded ${currentTab === 'home' ? 'bg-orange-500 text-white' : 'text-slate-300'}`}>Solutions</button>
        <button onClick={() => setCurrentTab('about')} className={`px-2.5 py-1.5 shrink-0 rounded ${currentTab === 'about' ? 'bg-orange-500 text-white' : 'text-slate-300'}`}>About</button>
        <button onClick={() => setCurrentTab('services')} className={`px-2.5 py-1.5 shrink-0 rounded ${currentTab === 'services' ? 'bg-orange-500 text-white' : 'text-slate-300'}`}>Freight</button>
        <button onClick={() => setCurrentTab('tracking')} className={`px-2.5 py-1.5 shrink-0 rounded ${currentTab === 'tracking' ? 'bg-orange-500 text-white' : 'text-slate-300'}`}>Tracking</button>
        <button onClick={() => setCurrentTab('quote')} className={`px-2.5 py-1.5 shrink-0 rounded ${currentTab === 'quote' ? 'bg-orange-500 text-white' : 'text-slate-300'}`}>Estimator</button>
        <button onClick={() => setCurrentTab('fleet')} className={`px-2.5 py-1.5 shrink-0 rounded ${currentTab === 'fleet' ? 'bg-orange-500 text-white' : 'text-slate-300'}`}>Fleet</button>
        <button onClick={() => setCurrentTab('careers')} className={`px-2.5 py-1.5 shrink-0 rounded ${currentTab === 'careers' ? 'bg-orange-500 text-white' : 'text-slate-300'}`}>Careers</button>
        <button onClick={() => setCurrentTab('blog')} className={`px-2.5 py-1.5 shrink-0 rounded ${currentTab === 'blog' ? 'bg-orange-500 text-white' : 'text-slate-300'}`}>Insights</button>
        <button onClick={() => setCurrentTab('contact')} className={`px-2.5 py-1.5 shrink-0 rounded ${currentTab === 'contact' ? 'bg-orange-500 text-white' : 'text-slate-300'}`}>Contact</button>
        {user && user.role === 'admin' && (
          <button onClick={() => setCurrentTab('admin')} className="px-2.5 py-1.5 shrink-0 bg-red-600 rounded text-white font-bold">Admin</button>
        )}
      </div>

      {/* ----------------- CORE ROUTE RENDERER ----------------- */}
      <main id="main-layer" className="flex-grow p-4 md:p-6 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* LEFT COLUMN: ACTIVE PAGE MODULES (2/3 Grid width on high density layouts) */}
        <div id="primary-contents" className="lg:col-span-2 flex flex-col gap-6">
          
          {/* TAB 1: HOME PAGE */}
          {currentTab === 'home' && (
            <>
              {/* HERO SECTION */}
              <section id="banner-hero" className="relative bg-slate-950 rounded-2xl overflow-hidden shadow-2xl border border-slate-800 flex flex-col md:flex-row items-center p-6 md:p-10 min-h-[380px]">
                <div className="absolute inset-0 opacity-15 pointer-events-none">
                  <svg width="100%" height="100%" viewBox="0 0 1000 1000">
                    <defs>
                      <pattern id="home-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#home-grid)"/>
                  </svg>
                </div>

                <div className="z-10 max-w-xl text-white space-y-4">
                  <div className="inline-flex items-center space-x-2 bg-orange-500/15 border border-orange-500/30 px-3 py-1 rounded-full text-xs text-orange-400 font-mono font-bold">
                    <span className="w-2 h-2 bg-orange-500 rounded-full animate-ping"></span>
                    <span>ENTERPRISE GLOBAL LOGISTICS FEED</span>
                  </div>
                  <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight uppercase font-sans">
                    {text.heroTitle.split("Secure")[0]}<span className="text-orange-500">Secure</span> Global Solutions
                  </h1>
                  <p className="text-slate-300 text-sm leading-relaxed max-w-lg">
                    {text.heroDesc}
                  </p>
                  
                  <div className="flex flex-wrap gap-3 pt-3">
                    <button onClick={() => setCurrentTab('quote')} className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded font-black text-xs uppercase tracking-wider transition-all shadow hover:shadow-orange-500/30">
                      {text.getQuote}
                    </button>
                    <button onClick={() => setCurrentTab('tracking')} className="bg-transparent border border-slate-500 text-white hover:bg-slate-900 px-6 py-3 rounded font-black text-xs uppercase tracking-wider transition-all">
                      {text.trackShipment}
                    </button>
                  </div>
                </div>

                {/* Abs Graphic */}
                <div className="absolute right-0 bottom-0 w-1/3 h-full hidden md:flex items-end justify-end p-4 pointer-events-none opacity-20">
                  <div className="text-9xl font-black text-white italic -mr-4 -mb-4 underline decoration-orange-500">SWIFT</div>
                </div>
              </section>

              {/* INTEGRATED BUSINESS TELEMETRY STATISTICS */}
              <section id="metrics-panel" className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className={`p-4 rounded-xl shadow-sm border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} text-center`}>
                  <div className="text-2xl md:text-3xl font-extrabold text-orange-500">220+</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Countries Covered</div>
                </div>
                <div className={`p-4 rounded-xl shadow-sm border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} text-center`}>
                  <div className="text-2xl md:text-3xl font-extrabold text-orange-500">14,204</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Daily Routes</div>
                </div>
                <div className={`p-4 rounded-xl shadow-sm border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} text-center`}>
                  <div className="text-2xl md:text-3xl font-extrabold text-orange-500">4.8 Min</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Dispatch Latency</div>
                </div>
                <div className={`p-4 rounded-xl shadow-sm border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} text-center`}>
                  <div className="text-2xl md:text-3xl font-extrabold text-orange-500">99.98%</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Secure Audit Pass</div>
                </div>
              </section>

              {/* SERVICE TEASERS */}
              <section id="services-grid" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-black tracking-tight uppercase border-l-4 border-orange-500 pl-2">
                    Priority Transport Divisions
                  </h2>
                  <button onClick={() => setCurrentTab('services')} className="text-xs text-orange-500 hover:underline flex items-center font-bold">
                    View All Services <ChevronRight className="w-3 h-3 ml-1" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className={`p-5 rounded-xl border transition-all hover:scale-[1.01] ${themeDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="w-10 h-10 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-400 mb-3">
                      <Plane className="w-5 h-5 text-orange-500" />
                    </div>
                    <h3 className="font-bold text-sm tracking-tight">Express Air Freight</h3>
                    <p className="text-xs text-slate-400 mt-1 lines-clamp-2">Priority cold-chain, hazardous log management and trans-oceanic flight schedule planning.</p>
                  </div>

                  <div className={`p-5 rounded-xl border transition-all hover:scale-[1.01] ${themeDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="w-10 h-10 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-400 mb-3">
                      <Truck className="w-5 h-5 text-orange-500" />
                    </div>
                    <h3 className="font-bold text-sm tracking-tight">Interstate Smart Trucking</h3>
                    <p className="text-xs text-slate-400 mt-1 lines-clamp-2">CDL-A driven high capacity semi-hauls with telemetry and constant route optimizations.</p>
                  </div>

                  <div className={`p-5 rounded-xl border transition-all hover:scale-[1.01] ${themeDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="w-10 h-10 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-400 mb-3">
                      <Ship className="w-5 h-5 text-orange-500" />
                    </div>
                    <h3 className="font-bold text-sm tracking-tight">Ocean Vessel Containers</h3>
                    <p className="text-xs text-slate-400 mt-1 lines-clamp-2">Cost-effective shipping lines with predicted port dwell analytics integration.</p>
                  </div>
                </div>
              </section>

              {/* CLIENT TESTIMONIALS */}
              <section id="testimonials" className="space-y-4">
                <h2 className="text-sm font-bold text-orange-500 uppercase tracking-widest">{text.whyChoose}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className={`p-4 rounded-xl border ${themeDark ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <p className="text-xs italic text-slate-300">
                      "SwiftLogix has saved our hardware manufacturing team millions in penalties. Their real-time predictive port dwell alerts are strikingly precise."
                    </p>
                    <div className="mt-3 flex items-center space-x-2">
                      <div className="w-6 h-6 bg-slate-700 rounded-full flex items-center justify-center font-bold text-[10px] text-white">AM</div>
                      <div>
                        <div className="text-[10px] font-bold">Arthur Pendelton</div>
                        <div className="text-[8px] text-slate-500">Director of Ops, Microchip Fasteners</div>
                      </div>
                    </div>
                  </div>

                  <div className={`p-4 rounded-xl border ${themeDark ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <p className="text-xs italic text-slate-300">
                      "We transition over ten tons of vaccine serums weekly. Their electric freight van scheduling ensures tight cold-chain compliance down to seconds."
                    </p>
                    <div className="mt-3 flex items-center space-x-2">
                      <div className="w-6 h-6 bg-slate-700 rounded-full flex items-center justify-center font-bold text-[10px] text-white">HA</div>
                      <div>
                        <div className="text-[10px] font-bold">Hassan Al-Sabbah</div>
                        <div className="text-[8px] text-slate-500">Global Supply, BioFarma Gmbh</div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* ENTERPRISE LOGISTICS PARTNERS */}
              <section id="partners" className={`p-4 rounded-xl border ${themeDark ? 'bg-slate-900/30 border-slate-800' : 'bg-white border-slate-200'} space-y-2`}>
                <div className="text-center text-[10px] font-bold uppercase tracking-widest text-slate-400">Trusted Global Transport Orchestrators</div>
                <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 py-2 grayscale opacity-40">
                  <span className="font-mono text-xs font-black tracking-tighter">ALLIANCE SHIPPING</span>
                  <span className="font-mono text-xs font-black tracking-tighter">INTELLIGENT RAIL</span>
                  <span className="font-mono text-xs font-black tracking-tighter">PACIFIC PORTS</span>
                  <span className="font-mono text-xs font-black tracking-tighter">EUROPE FRA LOGISTICS</span>
                </div>
              </section>
            </>
          )}

          {/* TAB 2: ABOUT US */}
          {currentTab === 'about' && (
            <section id="about-portal" className={`p-6 rounded-xl border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-6`}>
              <div>
                <h1 className="text-2xl font-black text-slate-100 uppercase tracking-tight border-b border-slate-800 pb-2">
                  Precision Global Transport Pioneer
                </h1>
                <p className="text-xs text-orange-400 font-mono uppercase tracking-wide mt-2">Established 2012 — Rooted in Autonomous Route Optimization</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300 leading-relaxed">
                <div className="space-y-3">
                  <h3 className="font-bold text-slate-100 text-sm">Our Rich Heritage</h3>
                  <p>
                    SwiftLogix Logistics launched to solve terminal synchronization delays at busy coastal ports. By introducing telemetry sensors and AI-assisted double-rail schedules, we've helped more than 14,000 corporate clients shave off delays.
                  </p>
                  <p>
                    Operating a mixed high-efficiency fleet including class-8 heavy smart tractors, cargo passenger planes, and ocean liners, we bridge the gap between regional warehouses.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-bold text-slate-100 text-sm">Mission & Vision</h3>
                  <p className="border-l-2 border-orange-500 pl-3 italic">
                    "To orchestrate zero-carbon, bulletproof multi-modal shipping lanes combining deep machine learning with elite driving crews."
                  </p>
                  <h3 className="font-bold text-slate-100 text-sm">Why Corporations Align with Us</h3>
                  <ul className="space-y-1 list-disc list-inside text-slate-400">
                    <li>Certified Temperature Cold-Chain systems</li>
                    <li>2-Hour Guaranteed Ops Dispatch turnaround</li>
                    <li>Fully integrated REST APIs for ERP software</li>
                    <li>Secure cargo custom cleared compliance</li>
                  </ul>
                </div>
              </div>

              {/* Leadership team section */}
              <div className="space-y-3 pt-4 border-t border-slate-800">
                <h3 className="text-sm font-bold uppercase tracking-widest text-orange-500">Global Strategy Officers</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { name: 'Marcus Sterling', role: 'Chief Executive Officer', origin: 'DHL Group' },
                    { name: 'Dr. Evelyn Carter', role: 'Head of Predictive AI', origin: 'MIT Logistics Lab' },
                    { name: 'Sven Lindqvist', role: 'V.P. of Maritime Operations', origin: 'Maersk Regional' }
                  ].map((lead, idx) => (
                    <div key={idx} className="p-3 bg-slate-950/60 rounded border border-slate-800 text-center">
                      <div className="font-bold text-xs text-slate-100">{lead.name}</div>
                      <div className="text-[9px] text-orange-400">{lead.role}</div>
                      <div className="text-[8px] text-slate-500 mt-1">Pre-association: {lead.origin}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* TAB 3: SERVICES */}
          {currentTab === 'services' && (
            <section id="services-portal" className="space-y-6">
              <div className={`p-6 rounded-xl border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <h1 className="text-2xl font-black uppercase tracking-tight">Our Specialty Freight Capabilities</h1>
                <p className="text-xs text-slate-400 mt-1">
                  We operate a tightly standardized framework ensuring your shipment remains compliant, thermal-locked, and tracked to five decimal points.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: "Road Freight & Interstate Haulage", desc: "Long-haul smart container trailers with driver safety telemetry, dynamic fuel monitors, and dual-axle double-stack trailers.", icon: Truck, cap: "25 Metric Tons per truck" },
                  { title: "Air Freight Express Services", desc: "For time-critical delivery globally within 48 hours. Temperature climate control chambers mapped strictly for vaccine lines.", icon: Plane, cap: "Up to 140 Tons payload" },
                  { title: "Ocean Freight Carriers", desc: "International sea shipping utilizing deep predictive analytics to calculate ocean current routes and docker labor schedules.", icon: Ship, cap: "18,000 TEU containment" },
                  { title: "Smart Warehousing & Cold-Locks", desc: "Strategic cross-dock storage facilities mapped with precise relative humidity controllers and zero-idle loading docks.", icon: Warehouse, cap: "Over 8,000,000 Sq Ft global footprint" },
                  { title: "Supply Chain Consulting", desc: "Our analysts restructure transit models to reduce shipping mileage by up to 34% using modern logistical planning.", icon: Award, cap: "Full custom ERP automation" },
                  { title: "Last Mile Electric Sprinters", desc: "Fully electric zero-emission sprinters mapped with urban route prioritization to bypass standard package bottlenecks.", icon: Users, cap: "3.5 Ton payload city vehicles" }
                ].map((s, idx) => {
                  const IconComp = s.icon;
                  return (
                    <div key={idx} className={`p-5 rounded-xl border ${themeDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'} space-y-2`}>
                      <div className="flex items-center space-x-2">
                        <div className="p-2 bg-orange-500/10 rounded">
                          <IconComp className="w-5 h-5 text-orange-500" />
                        </div>
                        <h3 className="font-bold text-sm text-slate-100">{s.title}</h3>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
                      <div className="pt-2 flex justify-between items-center border-t border-slate-800 text-[9px] font-mono">
                        <span className="text-slate-500">PAYLOAD LIMIT:</span>
                        <span className="text-orange-400 font-bold">{s.cap}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* TAB 4: TRACKING PORTAL */}
          {currentTab === 'tracking' && (
            <section id="tracking-portal" className="space-y-6">
              
              {/* Tracker input panel */}
              <div className={`p-6 rounded-xl border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-4`}>
                <h2 className="text-lg font-black uppercase tracking-tight text-white flex items-center gap-2">
                  <Search className="w-5 h-5 text-orange-500" /> Track Global Cargo Telemetry
                </h2>
                <p className="text-xs text-slate-400">
                  Insert your tracking ID (e.g. <span className="font-mono text-orange-400">SLX-8012-US</span> or <span className="font-mono text-orange-400">SLX-2490-EU</span>) to extract live GPS status, temperature parameters, and transport milestones from our register database.
                </p>

                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    placeholder={text.searchPlaceholder}
                    className="flex-grow bg-slate-950 border border-slate-700 rounded px-3 py-2 text-xs focus:outline-none focus:border-orange-500 font-mono text-white"
                  />
                  <button 
                    onClick={() => handleTrackingQuery(searchId)}
                    className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded text-xs font-black uppercase transition-colors"
                  >
                    Track Status
                  </button>
                </div>

                {trackingError && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded font-mono">
                    ⚠️ {trackingError}
                  </div>
                )}
              </div>

              {/* TRACKING DETAIL EXPANSION */}
              {searchedShipment ? (
                <div className={`rounded-xl border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} overflow-hidden space-y-4`}>
                  <div className="bg-[#0f172a] px-6 py-4 border-b border-slate-800 flex flex-wrap justify-between items-center gap-2">
                    <div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Waybill Certificate</div>
                      <div className="text-sm font-black text-white font-mono">{searchedShipment.id} ({searchedShipment.cargoType})</div>
                    </div>
                    <span className={`px-3 py-1 font-mono text-[9px] font-bold rounded uppercase tracking-wider ${
                      searchedShipment.status === 'delivered' ? 'bg-green-500/15 text-green-400 border border-green-500/30' :
                      searchedShipment.status === 'in_transit' ? 'bg-blue-500/15 text-blue-400 border border-blue-500/30' :
                      'bg-orange-500/15 text-orange-400 border border-orange-500/30'
                    }`}>
                      {searchedShipment.status.replace('_', ' ')}
                    </span>
                  </div>

                  {/* Geolocation visual map mock */}
                  <div className="p-4">
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-slate-400 uppercase font-mono">Simulated Geolocation Feed & Node Grid</span>
                        <span className="text-[9px] font-bold font-mono text-orange-500">GPS LAT: {searchedShipment.currentLat.toFixed(4)} | LNG: {searchedShipment.currentLng.toFixed(4)}</span>
                      </div>
                      
                      {/* Simulated Interactive Route Map */}
                      <div className="h-44 bg-slate-900 rounded border border-slate-800 relative overflow-hidden flex items-center justify-center">
                        <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-no-repeat bg-center opacity-10 grayscale scale-150"></div>
                        
                        {/* Dynamic route dots representation */}
                        {searchedShipment.routeCoordinates && searchedShipment.routeCoordinates.length > 0 && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-4">
                            <svg className="w-full h-full text-orange-500" strokeWidth="1.5" fill="none">
                              {/* Route Path line representation */}
                              <polyline 
                                points="40,110 120,60 200,90 280,50" 
                                className="stroke-orange-500/40 stroke-dasharray-[4] animate-pulse"
                                strokeDasharray="5,5"
                              />
                            </svg>
                            {/* Marker dot */}
                            <div className="absolute top-[40%] left-[45%] flex flex-col items-center">
                              <span className="absolute w-4 h-4 bg-orange-600 rounded-full animate-ping opacity-75"></span>
                              <MapPin className="w-5 h-5 text-orange-500 drop-shadow-md" />
                              <span className="bg-slate-950 text-white font-mono text-[8px] px-1 py-0.5 rounded border border-slate-700 mt-1 whitespace-nowrap">CARGO CARRIER ACTIVE</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Core Attributes */}
                  <div className="px-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono py-2">
                    <div>
                      <div className="text-slate-500 text-[10px]">PICKUP HUB:</div>
                      <div className="text-slate-300 font-bold">{searchedShipment.pickupLocation}</div>
                    </div>
                    <div>
                      <div className="text-slate-500 text-[10px]">DELIVERY HARBOR:</div>
                      <div className="text-slate-300 font-bold">{searchedShipment.deliveryLocation}</div>
                    </div>
                    <div>
                      <div className="text-slate-500 text-[10px]">CARGO WEIGHT:</div>
                      <div className="text-slate-300 font-bold">{searchedShipment.weight.toLocaleString()} kg</div>
                    </div>
                    <div>
                      <div className="text-slate-500 text-[10px]">SERVICE LEVEL:</div>
                      <div className="text-orange-400 uppercase font-black">{searchedShipment.serviceType}</div>
                    </div>
                  </div>

                  {/* PROGRESS LOG TIMELINE */}
                  <div className="p-6 border-t border-slate-800 space-y-3">
                    <h3 className="text-xs font-black uppercase tracking-wider text-white">Verified Custom Clearance Ledger</h3>
                    
                    <div className="space-y-4">
                      {searchedShipment.history && searchedShipment.history.map((evt, eIdx) => (
                        <div key={eIdx} className="flex gap-4 items-start text-xs">
                          <div className="flex flex-col items-center pt-1 shrink-0">
                            <div className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow shadow-orange-500/50"></div>
                            {eIdx < (searchedShipment.history?.length || 0) - 1 && (
                              <div className="w-0.5 h-10 bg-slate-700 my-1"></div>
                            )}
                          </div>
                          <div className="bg-slate-950/40 p-3 rounded border border-slate-800/80 flex-grow font-mono">
                            <div className="flex justify-between items-center text-[10px] text-slate-400">
                              <span className="font-bold text-orange-400">{evt.location}</span>
                              <span>{new Date(evt.timestamp).toLocaleString()}</span>
                            </div>
                            <div className="text-slate-300 mt-1 font-sans">{evt.description}</div>
                            <div className="text-[8px] text-slate-500 mt-1">STATUS STAMP: {evt.status.toUpperCase()}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className={`p-8 rounded-xl border text-center ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} text-slate-400 text-xs font-mono`}>
                  💡 Please verify tracking number format and run search. Precompiled default simulation cargo: <button onClick={() => { setSearchId('SLX-8012-US'); handleTrackingQuery('SLX-8012-US'); }} className="text-orange-400 underline font-extrabold hover:text-orange-300">SLX-8012-US</button> or <button onClick={() => { setSearchId('SLX-2490-EU'); handleTrackingQuery('SLX-2490-EU'); }} className="text-orange-400 underline font-extrabold hover:text-orange-300">SLX-2490-EU</button>
                </div>
              )}
            </section>
          )}

          {/* TAB 5: REQUEST QUOTE */}
          {currentTab === 'quote' && (
            <section id="quote-calculator" className={`p-6 rounded-xl border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-6`}>
              <div>
                <h1 className="text-xl font-black uppercase tracking-tight text-white border-b border-slate-800 pb-2 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-orange-500" /> Custom Shipping Rate Calculator
                </h1>
                <p className="text-xs text-slate-400 mt-1">
                  Using state-of-the-art volumetric mapping and multi-modal routing algorithms to output instant pricing estimations compliant with current marine custom tariffs.
                </p>
              </div>

              <form onSubmit={handleQuoteCalculation} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="space-y-1.5">
                  <label className="text-slate-400 font-bold uppercase block text-[10px]">Client / Corporation Name</label>
                  <input 
                    type="text" 
                    value={calcName} 
                    onChange={(e) => setCalcName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded focus:outline-none focus:border-orange-500 font-sans text-white text-[11px]" 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 font-bold uppercase block text-[10px]">Contact Email Address</label>
                  <input 
                    type="email" 
                    value={calcEmail} 
                    onChange={(e) => setCalcEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded focus:outline-none focus:border-orange-500 font-sans text-white text-[11px]" 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 font-bold uppercase block text-[10px]">Phone contact</label>
                  <input 
                    type="text" 
                    value={calcPhone} 
                    onChange={(e) => setCalcPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded focus:outline-none focus:border-orange-500 font-sans text-white text-[11px]" 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 font-bold uppercase block text-[10px]">CARGO TYPE DESCRIPTOR</label>
                  <input 
                    type="text" 
                    value={calcCargo} 
                    onChange={(e) => setCalcCargo(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded focus:outline-none focus:border-orange-500 font-sans text-white text-[11px]" 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 font-bold uppercase block text-[10px]">Pickup Location Hub</label>
                  <select 
                    value={calcPickup} 
                    onChange={(e) => setCalcPickup(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded focus:outline-none focus:border-orange-500 text-white text-[11px] font-sans"
                  >
                    <option>Los Angeles Port, CA</option>
                    <option>Seattle Port Terminal, WA</option>
                    <option>Frankfurt Cargo Terminal (FRA), Germany</option>
                    <option>Shanghai Pudong Cargo Hub, China</option>
                    <option>London Regional Office, UK</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 font-bold uppercase block text-[10px]">Delivery Harbour / Warehouse</label>
                  <select 
                    value={calcDeliver} 
                    onChange={(e) => setCalcDeliver(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded focus:outline-none focus:border-orange-500 text-white text-[11px] font-sans"
                  >
                    <option>Dallas Distribution Center, TX</option>
                    <option>Salt Lake City Warehouse, UT</option>
                    <option>Le Havre Marine Port, France</option>
                    <option>Sydney Kingsford Airport, Australia</option>
                    <option>Munich Industrial Park, Germany</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 font-bold uppercase block text-[10px]">CARGO WEIGHT (kg)</label>
                  <input 
                    type="number" 
                    value={calcWeight} 
                    onChange={(e) => setCalcWeight(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded focus:outline-none focus:border-orange-500 text-white text-[11px]" 
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 font-bold uppercase block text-[10px]">SERVICE PRIORITY</label>
                  <select 
                    value={calcService} 
                    onChange={(e) => setCalcService(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded focus:outline-none focus:border-orange-500 text-white text-[11px] font-sans"
                  >
                    <option value="express">Express (Air Premium - ~48 hour limit)</option>
                    <option value="standard">Standard (Interstate Truck/Rail)</option>
                    <option value="saver">Saver (Bulk container oceanic routes)</option>
                  </select>
                </div>

                <div className="md:col-span-2 pt-2">
                  <button 
                    type="submit" 
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded text-xs font-black uppercase tracking-widest transition-colors"
                  >
                    Submit Quotation Formulation
                  </button>
                </div>
              </form>

              {quoteSuccessMsg && (
                <div className="p-4 bg-green-500/10 border border-green-500/30 text-green-400 text-xs rounded font-mono space-y-2">
                  <div>✅ {quoteSuccessMsg}</div>
                </div>
              )}
            </section>
          )}

          {/* TAB 6: FLEET SPECIFICATIONS */}
          {currentTab === 'fleet' && (
            <section id="fleet-showcase" className="space-y-6">
              <div className={`p-6 rounded-xl border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <h1 className="text-2xl font-black uppercase tracking-tight">Active Transcontinental Fleet</h1>
                <p className="text-xs text-slate-400 mt-1">
                  SwiftLogix operates low-latency transport options built to endure long transcontinental segments while relaying live telemetry back to our ops centers.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fleet.map((car, idx) => (
                  <div key={idx} className={`p-5 rounded-xl border ${themeDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'} flex gap-4 items-start`}>
                    <div className="w-16 h-16 bg-slate-950 border border-slate-800 rounded flex flex-col items-center justify-center text-orange-500 shrink-0">
                      {car.type === 'Cargo Jet' ? <Plane className="w-8 h-8" /> : 
                       car.type === 'Ocean Vessel' ? <Ship className="w-8 h-8" /> : 
                       <Truck className="w-8 h-8" />}
                      <span className="text-[7px] text-slate-500 font-mono font-bold uppercase mt-1 text-center">{car.type}</span>
                    </div>

                    <div className="flex-grow space-y-1 text-xs">
                      <div className="font-bold text-slate-100 font-sans text-sm">{car.name}</div>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{car.description}</p>
                      
                      <div className="pt-2 grid grid-cols-2 gap-x-2 gap-y-1 text-[9px] font-mono border-t border-slate-800 text-slate-400">
                        <div>CAPACITY: <span className="text-orange-400 font-semibold">{car.capacity}</span></div>
                        <div>LICENSE CODE: <span className="text-white">{car.licensePlate}</span></div>
                        <div>FUEL/KW RATE: <span className="text-green-400">{car.fuelEfficiency}</span></div>
                        <div>STATUS: <span className="text-green-400 uppercase font-bold">{car.status}</span></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* TAB 7: CAREERS PORTAL */}
          {currentTab === 'careers' && (
            <section id="careers-portal" className="space-y-6">
              <div className={`p-6 rounded-xl border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <h1 className="text-2xl font-black uppercase tracking-tight">Drive with SwiftLogix</h1>
                <p className="text-xs text-slate-400 mt-1">
                  We are recruiting elite interstate hauling captains, cargo dispatch crews, and supply chain analysts to join our fast-scaling network.
                </p>
              </div>

              {!selectedJob ? (
                <div className="space-y-4">
                  {careers.map((job) => (
                    <div key={job.id} className={`p-5 rounded-xl border ${themeDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'} flex justify-between items-start gap-4`}>
                      <div className="space-y-2 text-xs">
                        <span className="px-2 py-0.5 bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[9px] font-mono font-bold uppercase tracking-wide rounded">
                          {job.department}
                        </span>
                        <h3 className="font-extrabold text-sm text-slate-100 mt-2">{job.title}</h3>
                        <div className="flex gap-4 text-[10px] text-slate-400 font-mono">
                          <div>📍 LOCATION: {job.location}</div>
                          <div>💼 TYPE: {job.type}</div>
                        </div>
                        <p className="text-slate-300 font-sans mt-2">{job.description}</p>
                      </div>

                      <button 
                        onClick={() => {
                          setSelectedJob(job);
                          setAppFormName('');
                          setAppFormEmail('');
                        }}
                        className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase px-4 py-2 shrink-0 rounded transition border border-slate-700"
                      >
                        Apply Now
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={`p-6 rounded-xl border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-4`}>
                  <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                    <div>
                      <div className="text-[10px] font-bold text-orange-500 uppercase font-mono">ONLINE APPLICATION INTAKE</div>
                      <h2 className="text-sm font-bold text-slate-100">{selectedJob.title}</h2>
                    </div>
                    <button onClick={() => setSelectedJob(null)} className="text-xs text-slate-400 font-bold hover:text-white uppercase font-mono">
                      ← Cancel
                    </button>
                  </div>

                  <form onSubmit={handleJobApplication} className="grid grid-cols-1 gap-4 font-mono text-xs">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className="text-slate-400 block text-[9px] uppercase font-bold">Your full name</label>
                        <input 
                          type="text" 
                          required 
                          value={appFormName} 
                          onChange={(e) => setAppFormName(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white font-sans text-xs" 
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-400 block text-[9px] uppercase font-bold">Email</label>
                        <input 
                          type="email" 
                          required 
                          value={appFormEmail} 
                          onChange={(e) => setAppFormEmail(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white font-sans text-xs" 
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-400 block text-[9px] uppercase font-bold">Phone contact</label>
                        <input 
                          type="text" 
                          required 
                          value={appFormPhone} 
                          onChange={(e) => setAppFormPhone(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white font-sans text-xs" 
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-400 block text-[9px] uppercase font-bold">Summarize your Logistics / Driving Experience</label>
                      <textarea 
                        rows={3} 
                        required 
                        value={appFormSummary}
                        onChange={(e) => setAppFormSummary(e.target.value)}
                        placeholder="Detail CDL levels, routes, freight background or general scheduling credentials."
                        className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white font-sans text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-400 block text-[9px] uppercase font-bold">Cover Letter</label>
                      <textarea 
                        rows={4} 
                        required 
                        value={appFormCover}
                        onChange={(e) => setAppFormCover(e.target.value)}
                        placeholder="Why do you fit SwiftLogix operations safety ethos?"
                        className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white font-sans text-xs"
                      />
                    </div>

                    <button type="submit" className="bg-orange-600 hover:bg-orange-700 text-white font-black uppercase py-2 py-3 rounded tracking-widest text-[11px] transition-colors">
                      File Official Employment Application
                    </button>
                  </form>

                  {appSuccess && (
                    <div className="p-3 bg-green-500/10 border border-green-500/30 text-green-400 rounded text-xs">
                      {appSuccess}
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* TAB 8: BLOG & PORT INSIGHTS */}
          {currentTab === 'blog' && (
            <section id="blog-insights" className="space-y-6">
              <div className={`p-6 rounded-xl border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <h1 className="text-2xl font-black uppercase tracking-tight">Logistics News & Supply Chain Insights</h1>
                <p className="text-xs text-slate-400 mt-1">
                  Read up on standard customs transit benchmarks, cold-chain refrigeration trends, and alternative electric trucking grids.
                </p>
              </div>

              <div className="space-y-6">
                {blogs.map((b) => (
                  <article key={b.id} className={`p-6 rounded-xl border ${themeDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'} space-y-3`}>
                    <div className="flex justify-between items-center text-[10px] uppercase font-mono font-bold text-orange-500">
                      <span>CATEGORY: {b.category}</span>
                      <span className="text-slate-500">{b.date} • {b.readTime}</span>
                    </div>

                    <h2 className="text-lg font-black text-slate-100">{b.title}</h2>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">{b.excerpt}</p>
                    
                    <div className="p-4 bg-slate-950/40 rounded border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
                      {b.content}
                    </div>

                    <div className="text-[10px] italic text-slate-500 font-mono pt-2 border-t border-slate-800 flex justify-between">
                      <span>AUTHOR: {b.author}</span>
                      <span>SWIFTLOGIX GLOBAL EDITORIAL LEDGER</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* TAB 9: CONTACT */}
          {currentTab === 'contact' && (
            <section id="contact-hub" className="space-y-4">
              <div className={`p-6 rounded-xl border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-4`}>
                <h2 className="text-lg font-black uppercase tracking-tight text-white">Coordinate with Logistics Command</h2>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Have an urgent maritime routing question, chemical containment hazard request, or heavy flatbed dispatch request? Email or submit your details to receive response under 2 hours.
                </p>

                <form onSubmit={handleContactSubmit} className="space-y-3 font-mono text-xs">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-slate-400 uppercase text-[9px] font-bold">Your Name</label>
                      <input 
                        type="text" 
                        required 
                        value={contactName} 
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400 uppercase text-[9px] font-bold">Email</label>
                      <input 
                        type="email" 
                        required 
                        value={contactEmail} 
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white" 
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase text-[9px] font-bold">Your Message / Urgent Operations Request</label>
                    <textarea 
                      rows={3} 
                      required 
                      value={contactMsg} 
                      onChange={(e) => setContactMsg(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white font-sans" 
                    />
                  </div>

                  <button type="submit" className="bg-orange-600 hover:bg-orange-700 text-white font-black uppercase tracking-widest px-6 py-2.5 rounded transition">
                    Dispatch Operations Ticket
                  </button>
                </form>

                {contactStatus && (
                  <div className="p-3 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs rounded font-mono">
                    {contactStatus}
                  </div>
                )}
              </div>

              {/* Verified HQ Addresses */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className={`p-4 rounded-xl border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-1`}>
                  <div className="text-orange-500 text-[10px] font-bold uppercase font-mono">NORTH AMERICA TRANSIT HQ</div>
                  <div className="font-bold text-xs text-white">Terminal 4 Port Road, Los Angeles, CA 90021</div>
                  <div className="text-slate-400 text-[11px] leading-relaxed">Operations: (310) 555-SWIFT | ops-la@swiftlogix.com</div>
                </div>

                <div className={`p-4 rounded-xl border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-1`}>
                  <div className="text-orange-500 text-[10px] font-bold uppercase font-mono">EUROPE LOGISTICS HUB</div>
                  <div className="font-bold text-xs text-white">Cargo Center Gate 18, Frankfurt Air Hub, 60549 Germany</div>
                  <div className="text-slate-400 text-[11px] leading-relaxed">Operations: +49 69 555-LX | ops-eu@swiftlogix.com</div>
                </div>
              </div>
            </section>
          )}

          {/* TAB 10: ADMIN DASHBOARD */}
          {currentTab === 'admin' && user && user.role === 'admin' && (
            <section id="admin-management-module" className="space-y-6">
              
              {/* Header metrics */}
              <div className="bg-slate-900 border-2 border-orange-500 rounded-xl p-5 text-white flex flex-wrap justify-between items-center gap-4">
                <div>
                  <h1 className="text-lg font-black tracking-tight uppercase text-orange-500">OPERATIONS CONTROL TERMINAL</h1>
                  <p className="text-[10px] text-slate-400 font-mono uppercase">System Node Security clearance matched: Global Operations Auditor</p>
                </div>
                
                <div className="flex gap-4 font-mono text-[10px]">
                  <div>WAYBILLS: <span className="text-orange-400 font-extrabold">{shipments.length}</span></div>
                  <div>QUOTE BIDS: <span className="text-orange-400 font-extrabold">{quotes.length}</span></div>
                  <div>CAREER APPS: <span className="text-orange-400 font-extrabold">{applications.length}</span></div>
                </div>
              </div>

              {/* GRID INTERACTIVES: Shipment list & Editor */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* 1. Register of actively tracked cargo */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-3">
                  <h2 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2 flex justify-between">
                    <span>Active Manifest Ledger</span>
                    <span className="text-orange-500">({shipments.length})</span>
                  </h2>

                  <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                    {shipments.map((s) => (
                      <div 
                        key={s.id} 
                        onClick={() => {
                          setAdminSelectedShipment(s);
                          setUpdateStatus(s.status);
                        }}
                        className={`p-3 rounded border text-xs font-mono cursor-pointer transition ${adminSelectedShipment?.id === s.id ? 'bg-slate-800 border-orange-500' : 'bg-slate-950/60 border-slate-800 hover:bg-slate-900'}`}
                      >
                        <div className="flex justify-between font-bold text-white">
                          <span>{s.id}</span>
                          <span className="text-orange-400 uppercase tracking-widest">{s.serviceType}</span>
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">Desc: {s.cargoType}</div>
                        <div className="flex justify-between text-[9px] text-slate-500 mt-1">
                          <span>Status: <b className="text-green-400 uppercase">{s.status}</b></span>
                          <span>W: {s.weight.toLocaleString()} kg</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Form - Initiate New Custom Shipment */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-3 font-mono text-xs text-slate-300">
                  <h2 className="text-xs font-black text-orange-500 uppercase tracking-wider border-b border-slate-800 pb-2">
                    Initiate Trackable Cargo File
                  </h2>

                  <form onSubmit={handleAdminCreateShipment} className="space-y-2">
                    <div className="space-y-0.5">
                      <label className="text-[9px] uppercase font-bold text-slate-400">Recipient / Client Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Intel Corp Division"
                        value={newSName} 
                        onChange={(e) => setNewSName(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 p-1.5 rounded text-white font-sans text-xs" 
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-0.5">
                        <label className="text-[9px] uppercase font-bold text-slate-400">Pickup Hub</label>
                        <select 
                          value={newSPickup} 
                          onChange={(e) => setNewSPickup(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 p-1.5 rounded text-white text-[11px] font-sans"
                        >
                          <option>Los Angeles Port, CA</option>
                          <option>Seattle Port Terminal, WA</option>
                          <option>Frankfurt Cargo Terminal (FRA), Germany</option>
                          <option>Shanghai Pudong Cargo Hub, China</option>
                        </select>
                      </div>

                      <div className="space-y-0.5">
                        <label className="text-[9px] uppercase font-bold text-slate-400">Delivery Warehouse</label>
                        <select 
                          value={newSDelivery} 
                          onChange={(e) => setNewSDelivery(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 p-1.5 rounded text-white text-[11px] font-sans"
                        >
                          <option>Dallas Distribution Center, TX</option>
                          <option>Salt Lake City Warehouse, UT</option>
                          <option>Le Havre Marine Port, France</option>
                          <option>Sydney Kingsford Airport, Australia</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-0.5">
                      <label className="text-[9px] uppercase font-bold text-slate-400">Cargo Type Description</label>
                      <input 
                        type="text" 
                        required 
                        value={newSCargo} 
                        onChange={(e) => setNewSCargo(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 p-1.5 rounded text-white font-sans text-xs" 
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-0.5">
                        <label className="text-[9px] uppercase font-bold text-slate-400">Weight (kg)</label>
                        <input 
                          type="number" 
                          value={newSWeight} 
                          onChange={(e) => setNewSWeight(Number(e.target.value))}
                          className="w-full bg-slate-950 border border-slate-800 p-1.5 rounded text-white text-xs" 
                        />
                      </div>

                      <div className="space-y-0.5">
                        <label className="text-[9px] uppercase font-bold text-slate-400">Estimated Cost ($)</label>
                        <input 
                          type="number" 
                          value={newSCost} 
                          onChange={(e) => setNewSCost(Number(e.target.value))}
                          className="w-full bg-slate-950 border border-slate-800 p-1.5 rounded text-white text-xs" 
                        />
                      </div>
                    </div>

                    <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 rounded text-[10px] uppercase tracking-wider transition-colors">
                      File Cargo Waybill Entry
                    </button>
                  </form>
                </div>
              </div>

              {/* SECTION: STAGING TRANSIT STATIONS EVENT APPEND (Active updates) */}
              {adminSelectedShipment && (
                <div className="bg-slate-900 border border-orange-500/40 rounded-xl p-5 space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                    <div>
                      <span className="text-[9px] font-bold text-orange-500 uppercase font-mono">SELECTED WAYBILL DATA NODE</span>
                      <h3 className="text-sm font-extrabold text-white">{adminSelectedShipment.id} — {adminSelectedShipment.customerName}</h3>
                    </div>
                    <button 
                      onClick={() => handleAdminDeleteShipment(adminSelectedShipment.id)}
                      className="bg-red-900/40 border border-red-500 hover:bg-red-950 text-red-400 font-mono text-[9px] px-2.5 py-1 rounded transition"
                    >
                      DROP RECORD
                    </button>
                  </div>

                  <form onSubmit={handleAdminUpdateStatus} className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono">
                    <div className="space-y-1">
                      <label className="text-slate-400 block text-[9px] uppercase font-bold">Logistics Status</label>
                      <select 
                        value={updateStatus} 
                        onChange={(e) => setUpdateStatus(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white text-[11px] font-sans"
                      >
                        <option value="pending">Pending Registration</option>
                        <option value="dispatched">Dispatched From Hub</option>
                        <option value="in_transit">In Transit / Segment Air-Ocean-Road</option>
                        <option value="out_for_delivery">Out For Last Mile Handover</option>
                        <option value="delivered">Delivered Successfully</option>
                        <option value="exception">Hold-Exception Delay Warning</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-400 block text-[9px] uppercase font-bold">Actual Coordinate Station</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Phoenix Rail Terminal, AZ"
                        value={updateLoc} 
                        onChange={(e) => setUpdateLoc(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white text-[11px] font-sans" 
                      />
                    </div>

                    <div className="space-y-1 md:col-span-2">
                      <label className="text-slate-400 block text-[9px] uppercase font-bold">Ops Clearance Milestone Description</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Passed container humidity testing."
                        value={updateDesc} 
                        onChange={(e) => setUpdateDesc(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white text-[11px] font-sans" 
                      />
                    </div>

                    <div className="md:col-span-4 text-right">
                      <button type="submit" className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-5 rounded text-[11px] uppercase tracking-wider transition">
                        Log Custom Clearance Event & Update GPS
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* CLIENT REQUESTED QUOTE ESTIMATIONS */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
                <h2 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2">
                  Client Rate Quote Requests ({quotes.length})
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {quotes.map((q) => (
                    <div key={q.id} className="p-3 bg-slate-950/60 rounded border border-slate-800 text-xs font-mono space-y-2">
                      <div className="flex justify-between font-bold text-slate-200">
                        <span>{q.id} ({q.name})</span>
                        <span className="text-green-400">${q.estimatedCost}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-sans">
                        Route: <b className="text-white">{q.pickupLocation}</b> → <b className="text-white">{q.deliveryLocation}</b> <br/>
                        Cargo: {q.cargoType} ({q.weight} kg)
                      </div>
                      <div className="flex justify-between items-center text-[10px] pt-1 border-t border-slate-800">
                        <span>State: <b className={`${q.status === 'pending' ? 'text-orange-400' : 'text-green-400'} uppercase hover:underline`}>{q.status}</b></span>
                        {q.status === 'pending' && (
                          <div className="flex gap-1">
                            <button onClick={() => handleAdminApproveQuote(q.id, 'approved')} className="bg-green-700 hover:bg-green-600 text-white px-2 py-0.5 rounded text-[8px] uppercase">Approve</button>
                            <button onClick={() => handleAdminApproveQuote(q.id, 'booked')} className="bg-blue-700 hover:bg-blue-600 text-white px-2 py-0.5 rounded text-[8px] uppercase">Book</button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CAREERS ONLINE APPLICATION CORNER */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
                <h2 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2 flex justify-between">
                  <span>Candidate Applications Review Ledger</span>
                  <button onClick={fetchApplications} className="text-orange-500 font-mono text-[9px] hover:underline">Re-fetch APPLICATIONS (Total: {applications.length})</button>
                </h2>

                {applications.length === 0 ? (
                  <div className="p-4 text-center text-slate-500 text-[10px] font-mono">No online submissions recorded inside session. View open positions in 'Careers' and submit test.</div>
                ) : (
                  <div className="space-y-3">
                    {applications.map((app) => (
                      <div key={app.id} className="p-3 bg-slate-950/60 rounded border border-slate-800 text-xs font-mono space-y-2">
                        <div className="flex justify-between text-slate-200">
                          <span className="font-bold text-orange-400">{app.name} ({app.jobTitle})</span>
                          <span className="text-[9px] text-slate-500">{new Date(app.timestamp).toLocaleString()}</span>
                        </div>
                        <div className="text-[11px] text-slate-400 italic">
                          Summary: {app.experienceSummary}
                        </div>
                        <div className="p-2 bg-slate-900 rounded font-sans text-[10px] text-slate-300">
                          Cover letter: {app.coverLetter}
                        </div>
                        <div className="text-[9px] text-slate-500">
                          Email: {app.email} | Phone: {app.phone}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}
        </div>

        {/* RIGHT COLUMN: INTERACTIVE NAVIGATION SIDE PANEL (1/3 Grid width on high density layout) */}
        <div id="side-contents" className="flex flex-col gap-6">
          
          {/* COMPACT REAL-TIME FLEET TICKER CARD */}
          <section id="fleet-live-widget" className={`p-4 rounded-xl border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-3`}>
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="text-xs font-black uppercase text-white tracking-tight flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-green-500 rounded-full inline-block animate-pulse"></span>
                Live Fleet Status Tracker
              </h3>
              <span className="text-[9px] font-bold text-slate-500">Global Feed</span>
            </div>

            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
              {[
                { name: "SLX-8842 Flight (Cargo A320)", destination: "Hamburg Airport, Germany", eta: "11:45", status: "In Flight [Mach-0.78]", color: "text-amber-400" },
                { name: "Global Vessel Goliath", destination: "Pudong Terminal, Shanghai", eta: "48h+", status: "High Seas Pacific Crossing", color: "text-blue-400" },
                { name: "RapidSprinter EV-82", destination: "Last Mile Downtown Berlin", eta: "10:20", status: "Dispatched Warehouse", color: "text-green-400" },
                { name: "CDL-A Truck Captain Team 12", destination: "Dallas Port Crossing", eta: "14:15", status: "En Route New Mexico", color: "text-emerald-400" }
              ].map((trk, idx) => (
                <div key={idx} className="p-2.5 bg-slate-950/60 rounded border border-slate-800 text-[10px] font-mono space-y-1">
                  <div className="flex justify-between items-center font-bold text-white">
                    <span>{trk.name}</span>
                    <span className={`text-[8px] uppercase tracking-wide px-1 rounded bg-slate-900 ${trk.color}`}>{trk.status}</span>
                  </div>
                  <div className="flex justify-between text-[9px] text-slate-500">
                    <span>Dest: <b>{trk.destination}</b></span>
                    <span>ETA: <b>{trk.eta}</b></span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* DENSE QUICK SHIPMENT TRACKING WIDGET (Direct Navigation trigger) */}
          <section id="tracking-quick-widget" className="bg-[#0f172a] rounded-xl border border-slate-800 overflow-hidden flex flex-col shadow-lg">
            <div className="bg-orange-500 px-5 py-3.5 text-white">
              <h3 className="font-bold text-sm uppercase tracking-tight">Search Logistics Ledgers</h3>
              <p className="text-[10px] opacity-90">Enter tracking ID for millimetric updates</p>
            </div>

            <div className="p-4 space-y-3 font-mono text-xs">
              <div className="relative">
                <input 
                  type="text" 
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  placeholder="Enter Waybill ID (SLX-8012-US)" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-3 pr-10 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 text-[11px]" 
                />
                <button 
                  onClick={() => {
                    setCurrentTab('tracking');
                    handleTrackingQuery(searchId);
                  }}
                  className="absolute right-2 top-2 bg-slate-900 text-white p-1 hover:bg-slate-800 rounded transition"
                >
                  <Search className="w-3.5 h-3.5 text-orange-500" />
                </button>
              </div>

              <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800 space-y-2 text-[10px]">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 uppercase">Waybill Status</span>
                  <span className="px-1.5 py-0.5 bg-blue-500/15 text-blue-400 font-extrabold rounded uppercase text-[8px]">ACTIVE TELEMETRY</span>
                </div>
                
                <div className="text-slate-300">
                  📍 Tracking: <span className="text-orange-400 font-extrabold">{searchId || 'SLX-8012-US'}</span>
                </div>
                <p className="text-slate-400 font-sans text-[10px] leading-snug">
                  Click searching button above to expand complete history timelines, estimated delivery times, custom clearance checklists and mapping vectors.
                </p>
              </div>
            </div>
          </section>

          {/* QUICK CHANNELS & EMERGENCY HOTLINES */}
          <section id="hotline-channels" className={`p-4 rounded-xl border ${themeDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-3 text-xs`}>
            <div className="font-bold uppercase tracking-widest text-[9px] text-slate-400 flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-orange-500" /> Operations Command Hotlines
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Global Customer Care:</span>
                <span className="font-mono text-orange-500 font-bold">1-800-SWIFT-LX</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Direct Custom Clearance:</span>
                <span className="font-mono text-orange-500 font-bold">ops@swiftlogix.com</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800">
              <button 
                onClick={() => {
                  setWhatsAppOpen(true);
                  setChatOpen(false);
                  setWhatsAppMessage("Hello! I am inquiring about tracking and urgent customs clearance support.");
                  const element = document.getElementById("ai-advisor-container");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded text-[10px] uppercase text-center flex items-center justify-center space-x-1 transition-transform cursor-pointer"
              >
                <span>💬 LAUNCH WHATSAPP DISPATCH CHAT</span>
              </button>
            </div>
          </section>

        </div>
      </main>

      {/* ----------------- ACTION FLOTATION DOCK: AI CHAT & WHATSAPP ----------------- */}
      <div id="ai-advisor-container" className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-mono">
        {/* WhatsApp interactive popover card */}
        {whatsAppOpen && (
          <div className="w-80 md:w-96 bg-slate-950 border-2 border-green-500 rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
            {/* Header */}
            <div className="bg-emerald-950 p-4 text-white flex justify-between items-center border-b border-green-500">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse mr-1"></div>
                <div>
                  <h4 className="font-black text-xs uppercase tracking-tight">Direct WhatsApp Desk</h4>
                  <p className="text-[8px] text-green-400 font-mono uppercase">SwiftLogix Priority Dispatchers</p>
                </div>
              </div>
              <button 
                onClick={() => setWhatsAppOpen(false)} 
                className="text-slate-300 hover:text-white font-mono text-sm"
              >
                ✖
              </button>
            </div>

            {/* Quick selectors & templates */}
            <div className="p-4 space-y-3 font-mono text-[11px] bg-slate-900/60 max-h-[300px] overflow-y-auto">
              <div>
                <label className="block text-[8px] uppercase font-bold text-slate-400 mb-1">Select Active Agent Desk</label>
                <select 
                  value={whatsAppAgent}
                  onChange={(e) => setWhatsAppAgent(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-xs text-white focus:outline-none focus:border-green-500 font-sans"
                >
                  <option value="Samantha (Air Cargo Dispatch & Express)">Samantha - Head of Air Freight & Express</option>
                  <option value="Marc (Ocean Saver Vessels & Heavy Load)">Marc - Ocean Saver Container Logistics</option>
                  <option value="David (Emergency Customs Broker & Rail)">David - Customs Clearance & Land Rail Desk</option>
                </select>
              </div>

              <div>
                <label className="block text-[8px] uppercase font-bold text-slate-400 mb-1">Select Message Template</label>
                <div className="flex flex-col gap-1">
                  {[
                    "Hello, I require cargo pricing for an upcoming shipment.",
                    "Hi, I need assistance tracking container status.",
                    "Hello, I am interested in CDL-A driver careers.",
                    "Custom Message..."
                  ].map((tpl, idx) => (
                    <button 
                      key={idx}
                      type="button"
                      onClick={() => {
                        if (tpl === "Custom Message...") {
                          setWhatsAppMessage("");
                        } else {
                          setWhatsAppMessage(tpl);
                        }
                      }}
                      className="text-left bg-slate-900 hover:bg-slate-850 p-1.5 rounded text-[10px] text-slate-300 border border-slate-800 truncate transition"
                    >
                      💡 {tpl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[8px] uppercase font-bold text-slate-400 mb-1">Your Custom Message</label>
                <textarea 
                  value={whatsAppMessage}
                  onChange={(e) => setWhatsAppMessage(e.target.value)}
                  placeholder="Type details (origin port, load weight, dimensions)..."
                  className="w-full h-20 bg-slate-950 border border-slate-800 rounded p-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-green-500 font-sans"
                />
              </div>
            </div>

            {/* Launch trigger button */}
            <div className="p-3 bg-slate-950 border-t border-slate-800">
              <button
                type="button"
                onClick={() => {
                  const finalMsg = `Hello SwiftLogix! I am reaching out to ${whatsAppAgent}.\n\nMessage: ${whatsAppMessage || 'Inquiry regarding logistics operations.'}`;
                  window.open(`https://wa.me/18005550190?text=${encodeURIComponent(finalMsg)}`, '_blank');
                }}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-2.5 rounded text-[10px] uppercase text-center flex items-center justify-center gap-2 tracking-wider transition-all"
              >
                <span>💬 Start WhatsApp Secure Chat</span>
              </button>
            </div>
          </div>
        )}

        {/* Gemini AI chatbot companion */}
        {chatOpen && (
          <div className="w-80 md:w-96 h-[450px] bg-slate-950 border-2 border-orange-500 rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
            {/* Advisor header */}
            <div className="bg-[#0f172a] p-4 text-white flex justify-between items-center border-b border-orange-500">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse mr-1"></div>
                <div>
                  <h4 className="font-black text-xs uppercase tracking-tight">AI Logistics Advisor v3.5</h4>
                  <p className="text-[8px] text-slate-400 font-mono uppercase">Secure Gemini-Guided Port Intelligence</p>
                </div>
              </div>
              <button 
                onClick={() => setChatOpen(false)} 
                className="text-slate-300 hover:text-white font-mono text-sm"
              >
                ✖
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-grow p-4 overflow-y-auto space-y-3 scrollbar-none font-mono text-[11px] bg-slate-900/40">
              {messages.map((m, idx) => (
                <div 
                  key={idx} 
                  className={`flex flex-col max-w-[85%] ${m.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                >
                  <span className="text-[8px] text-slate-500 mb-0.5">{m.sender === 'user' ? 'OPS CLIENT' : 'SWIFTADVISOR' } ({m.timestamp})</span>
                  <div className={`p-2.5 rounded-lg ${m.sender === 'user' ? 'bg-orange-600 text-white' : 'bg-slate-800 text-slate-100 border border-slate-700 font-sans'}`}>
                    {m.text}
                  </div>
                </div>
              ))}

              {chatLoading && (
                <div className="flex items-center space-x-1.5 text-orange-400 text-[10px]">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce delay-100"></span>
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce delay-200"></span>
                  <span>Consulting shipping schedules...</span>
                </div>
              )}
            </div>

            {/* Quick suggested chips */}
            <div className="px-3 py-1.5 bg-slate-900/80 border-t border-slate-800 flex gap-1.5 overflow-x-auto scrollbar-none text-[8.5px]">
              {[
                { label: "💰 Air rates", text: "Estimate express shipment price for 500kg cargo." },
                { label: "📍 Track SLX", text: "Where is my shipment SLX-8012-US?" },
                { label: "🚒 Career rules", text: "What CDL-A driver positions are open?" }
              ].map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setChatInput(chip.text);
                  }}
                  className="bg-slate-950 hover:bg-slate-800 text-slate-300 px-2 py-1 rounded-full border border-slate-850 transition whitespace-nowrap cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* Chat input form */}
            <form onSubmit={handleSendChatMessage} className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2">
              <input 
                type="text" 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about rates, priority air or cargo types..." 
                className="flex-grow bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 font-sans"
              />
              <button 
                type="submit" 
                className="bg-orange-600 hover:bg-orange-700 text-white p-2 rounded transition cursor-pointer flex items-center justify-center"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}

        {/* Floating trigger dock */}
        <div className="flex flex-col sm:flex-row gap-2 z-50">
          {/* WhatsApp Toggle Button */}
          {!whatsAppOpen && (
            <button 
              onClick={() => {
                setWhatsAppOpen(true);
                setChatOpen(false); // mutually exclusive 
              }}
              className="bg-green-600 hover:bg-green-700 text-white p-3.5 rounded-full shadow-2xl flex items-center gap-2 hover:scale-105 transition-all text-xs border border-green-500/20 font-black tracking-wider cursor-pointer font-mono"
            >
              <span className="text-white text-sm">💬</span>
              <span className="text-[10px] uppercase font-black tracking-wider pr-1 hidden sm:inline">WhatsApp Desk</span>
            </button>
          )}

          {/* AI Advisor Toggle Button */}
          {!chatOpen && (
            <button 
              onClick={() => {
                setChatOpen(true);
                setWhatsAppOpen(false); // mutually exclusive
              }}
              className="bg-orange-600 hover:bg-orange-700 text-white p-3.5 rounded-full shadow-2xl flex items-center gap-2 hover:scale-105 transition-all text-xs border border-orange-500/20 font-black tracking-wider cursor-pointer font-mono"
            >
              <MessageSquare className="w-5 h-5 text-white" />
              <span className="text-[10px] uppercase font-black tracking-wider pr-1 hidden sm:inline">Ask AI Logistics Agent</span>
            </button>
          )}
        </div>
      </div>

      {/* ----------------- AUTHENTICATION DIALOG OVERLAY ----------------- */}
      {showAuthOverlay && (
        <div id="auth-dialog" className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-950 border-2 border-orange-500 rounded-xl p-6 max-w-sm w-full space-y-4 shadow-2xl relative font-mono text-xs">
            <button 
              onClick={() => setShowAuthOverlay(false)} 
              className="absolute right-4 top-4 text-slate-400 hover:text-white"
            >
              ✖
            </button>

            <div>
              <h3 className="font-black text-sm text-orange-500 uppercase">SwiftLogix Portal Authentication</h3>
              <p className="text-[10px] text-slate-400 mt-1 uppercase">Access custom shipping lists and administrative stats dashboards</p>
            </div>

            <form onSubmit={handleAuthentication} className="space-y-3">
              {authMode === 'register' && (
                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-slate-400">Your Full / corporate Name</label>
                  <input 
                    type="text" 
                    required 
                    value={authRegisterName} 
                    onChange={(e) => setAuthRegisterName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white text-xs font-sans" 
                  />
                </div>
              )}

              <div className="space-y-1 font-mono">
                <label className="text-[9px] uppercase font-bold text-slate-400">Verified Corporate Email</label>
                <input 
                  type="email" 
                  required 
                  value={authEmail} 
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="admin@swiftlogix.com or user@swiftlogix.com"
                  className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white text-xs" 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase font-bold text-slate-400">Access Key Password</label>
                <input 
                  type="password" 
                  required 
                  value={authPassword} 
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="password123"
                  className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white text-xs" 
                />
              </div>

              {authError && (
                <div className="text-red-400 text-[10px]">
                  ⚠️ {authError}
                </div>
              )}

              <button 
                type="submit" 
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 rounded text-[11px] uppercase tracking-wider"
              >
                {authMode === 'login' ? 'Confirm Access Verification' : 'Initiate Corporate Profile'}
              </button>
            </form>

            <div className="text-center pt-2 border-t border-slate-800 text-[9px] text-slate-400 uppercase">
              {authMode === 'login' ? (
                <>
                  New to SwiftLogix?{' '}
                  <button onClick={() => { setAuthMode('register'); setAuthError(''); }} className="text-orange-500 underline">
                    Register Client Node
                  </button>
                </>
              ) : (
                <>
                  Already registered?{' '}
                  <button onClick={() => { setAuthMode('login'); setAuthError(''); }} className="text-orange-500 underline">
                    Login client credentials
                  </button>
                </>
              )}
            </div>

            <div className="p-2 bg-slate-900/60 rounded border border-slate-800 text-[9px] text-slate-500 mt-2 text-center select-all">
              💡 Test login as admin: <br/> Email: <b>admin@swiftlogix.com</b> <br/> Password: <b>password123</b>
            </div>
          </div>
        </div>
      )}

      {/* ----------------- ENTERPRISE GLOBAL FOOTER ----------------- */}
      <footer id="app-footer" className="bg-[#0f172a] text-slate-300 border-t border-slate-800 px-4 md:px-6 py-4 flex flex-col md:flex-row items-center justify-between text-[11px] mt-6 shrink-0 gap-4">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-slate-400 uppercase font-mono font-medium justify-center md:justify-start">
          <span>Global Operations Hotline: 1-800-SWIFT-LX</span>
          <span>Contact Centre: ops@swiftlogix.com</span>
          <span>Security protocol: TLS 1.3 LEDGER CERTIFIED</span>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex bg-slate-800 rounded p-1 space-x-2 text-[9px] font-mono text-slate-400">
            <span className="font-bold text-orange-400 select-none">EN</span>
            <span className="cursor-pointer hover:text-white" onClick={() => setLang('FR')}>FR</span>
            <span className="cursor-pointer hover:text-white" onClick={() => setLang('DE')}>DE</span>
            <span className="cursor-pointer hover:text-white" onClick={() => setLang('ES')}>ES</span>
            <span className="cursor-pointer hover:text-white" onClick={() => setLang('ZH')}>中文</span>
          </div>

          <span className="text-slate-500 text-[10px] font-mono">
            © {new Date().getFullYear()} SwiftLogix Logistics Corp. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}

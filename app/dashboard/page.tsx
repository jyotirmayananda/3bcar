"use client";

import { 
  Upload, FileText, History, CreditCard, Download, CheckCircle, Clock, 
  ChevronRight, ChevronLeft, Cpu, ShieldCheck, X
} from "lucide-react";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useDropzone } from "react-dropzone";
import GlowButton from "@/components/ui/GlowButton";
import { SERVICES_DATA } from "@/lib/servicesData";
import { vehicleData } from "@/lib/vehicleData";
import { motion, AnimatePresence } from "framer-motion";

interface Order {
  id: string;
  vehicleName: string;
  serviceType: string;
  status: string;
  createdAt: string;
}

const DashboardPage = () => {
  const { data: session } = useSession();
  const [activeTab, setActiveTab] = useState("orders");
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [userCredits, setUserCredits] = useState<number>(0);
  
  // Wizard State
  const [selectedVehicle, setSelectedVehicle] = useState({ brand: "", model: "", engine: "" });
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error("Failed to fetch orders", err);
    }
  };

  const fetchUserCredits = async () => {
    // Mocking for now - in a real app this would fetch from a profile API
    setUserCredits(1250);
  };

  useEffect(() => {
    if (session) {
      fetchOrders();
      fetchUserCredits();
    }
  }, [session]);

  const totalCredits = selectedServices.reduce((acc: number, id: string) => {
    const service = SERVICES_DATA.find(s => s.id === id);
    return acc + (service?.creditPrice || 0);
  }, 0);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => setUploadedFile(acceptedFiles[0]),
    multiple: false,
    accept: { "application/octet-stream": [".bin", ".ori"] },
  });

  const toggleService = (id: string) => {
    setSelectedServices((prev: string[]) => 
      prev.includes(id) ? prev.filter((s: string) => s !== id) : [...prev, id]
    );
  };

  const handleTopUp = async () => {
    try {
      const res = await fetch("/api/credits/topup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: 1000 }),
      });
      if (res.ok) {
        const data = await res.json();
        setUserCredits(data.newBalance);
        alert("Success! 1,000 credits added to your account.");
      }
    } catch (err) {
      console.error("Top-up failed", err);
    }
  };

  const handlePlaceOrder = async () => {
    if (!uploadedFile) return;
    
    setIsLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vehicleName: `${selectedVehicle.brand} ${selectedVehicle.model}`,
          serviceType: selectedServices.map(id => SERVICES_DATA.find(s => s.id === id)?.name).join(", "),
          price: totalCredits,
          originalFile: `/uploads/mock-${uploadedFile.name}`,
        }),
      });

      if (res.ok) {
        setShowWizard(false);
        setWizardStep(1);
        setSelectedServices([]);
        setUploadedFile(null);
        fetchOrders();
      } else {
        const err = await res.text();
        alert(err || "Failed to place order");
      }
    } catch (err) {
      console.error("Order submission error", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <aside className="lg:w-1/4">
            <div className="glass-card p-6 sticky top-32">
              <div className="flex items-center gap-4 mb-8 p-2 bg-white/5 rounded-xl">
                <div className="w-12 h-12 bg-neon-red rounded-lg flex items-center justify-center font-black text-xl">
                  {session?.user?.name?.[0] || "U"}
                </div>
                <div>
                  <h4 className="font-bold flex items-center gap-2">
                    {session?.user?.name || "User"}
                    <ShieldCheck size={14} className="text-neon-blue" />
                  </h4>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Professional Tuner</p>
                </div>
              </div>

              <nav className="space-y-2">
                {[
                  { id: "orders", icon: FileText, label: "My Orders" },
                  { id: "upload", icon: Upload, label: "Fast Upload" },
                  { id: "credits", icon: CreditCard, label: "Buy Credits" },
                  { id: "history", icon: History, label: "History" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all ${
                      activeTab === item.id ? "bg-neon-red text-white shadow-lg shadow-neon-red/20" : "text-gray-400 hover:bg-white/5"
                    }`}
                  >
                    <item.icon size={20} />
                    <span className="font-orbitron font-bold text-xs uppercase tracking-widest">{item.label}</span>
                  </button>
                ))}
              </nav>

              <div className="mt-12 p-4 bg-neon-blue/10 rounded-xl border border-neon-blue/20">
                <p className="text-[10px] text-neon-blue uppercase font-black mb-1">Account Balance</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-orbitron font-black italic">{userCredits.toLocaleString()}</p>
                  <span className="text-[10px] text-gray-500 uppercase font-black">Credits</span>
                </div>
                <GlowButton variant="blue" className="w-full mt-4 py-2 text-[10px]" onClick={handleTopUp}>Top Up Now</GlowButton>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:w-3/4 space-y-8">
            <header className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-black italic">TUNER <span className="text-neon-red">PORTAL</span></h1>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">Management Console v2.0</p>
              </div>
              <GlowButton variant="red" onClick={() => setShowWizard(true)}>
                New ECU Request
              </GlowButton>
            </header>

            {/* Content Tabs */}
            {activeTab === "orders" && (
              <div className="space-y-8">
                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { label: "Active Tickets", value: orders.filter(o => o.status === 'PENDING').length.toString(), icon: Clock, color: "neon-orange" },
                    { label: "Completed Files", value: orders.filter(o => o.status === 'DELIVERED').length.toString(), icon: CheckCircle, color: "neon-blue" },
                    { label: "Files Uploaded", value: orders.length.toString(), icon: Upload, color: "gray-400" },
                  ].map((stat) => (
                    <div key={stat.label} className="glass-card p-6 flex items-center gap-6">
                      <div className={`w-12 h-12 rounded-xl bg-${stat.color}/10 flex items-center justify-center text-${stat.color}`}>
                        <stat.icon size={24} />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">{stat.label}</p>
                        <p className="text-2xl font-orbitron font-black italic">{stat.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Orders Table */}
                <div className="glass-card overflow-hidden border-neon-red/10">
                  <div className="p-6 border-b border-white/5 flex justify-between items-center">
                    <h3 className="font-orbitron font-bold tracking-widest text-sm uppercase">File Queue</h3>
                    <button className="text-xs text-gray-400 hover:text-white transition-colors">Export CSV</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-white/5 text-[10px] text-gray-500 uppercase font-black">
                          <th className="px-6 py-4">Reference</th>
                          <th className="px-6 py-4">Vehicle Data</th>
                          <th className="px-6 py-4">Software Services</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Result</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {orders.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="px-6 py-12 text-center text-gray-500 font-bold italic">
                              No active tuning requests found.
                            </td>
                          </tr>
                        ) : (
                          orders.map((order) => (
                            <tr key={order.id} className="hover:bg-white/5 transition-colors group">
                              <td className="px-6 py-6 font-bold text-sm tracking-tight">
                                {order.id.slice(-8).toUpperCase()}
                                <p className="text-[10px] font-normal text-gray-500 mt-1">
                                  {new Date(order.createdAt).toLocaleDateString()}
                                </p>
                              </td>
                              <td className="px-6 py-6 font-bold text-sm">
                                {order.vehicleName}
                              </td>
                              <td className="px-6 py-6 text-gray-400 text-sm">
                                {order.serviceType}
                              </td>
                              <td className="px-6 py-6">
                                <span className={`inline-flex items-center gap-2 px-3 py-1 bg-white/5 text-neon-blue text-[10px] font-black uppercase rounded-full`}>
                                  {order.status}
                                </span>
                              </td>
                              <td className="px-6 py-6">
                                {order.status === "DELIVERED" ? (
                                  <button className="flex items-center gap-2 text-xs font-black text-neon-blue hover:text-white">
                                    <Download size={14} /> DOWNLOAD
                                  </button>
                                ) : (
                                  <span className="text-[10px] text-gray-600 italic">Processing...</span>
                                )}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* New Request Wizard Modal */}
      <AnimatePresence>
        {showWizard && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-card w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="p-8 border-b border-white/10 flex justify-between items-center bg-white/5">
                <div>
                  <h2 className="text-2xl font-black italic">NEW TUNING <span className="text-neon-red">REQUEST</span></h2>
                  <div className="flex gap-2 mt-2">
                    {[1, 2, 3, 4].map((s) => (
                      <div key={s} className={`h-1 w-12 rounded-full transition-all ${s <= wizardStep ? 'bg-neon-red' : 'bg-white/10'}`} />
                    ))}
                  </div>
                </div>
                <button onClick={() => setShowWizard(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              {/* Steps Body */}
              <div className="flex-grow overflow-y-auto p-8">
                {wizardStep === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-neon-red/10 text-neon-red flex items-center justify-center text-sm">1</span>
                      Identify Your Vehicle
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-black text-gray-500">Brand</label>
                        <select 
                          className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:ring-2 focus:ring-neon-red"
                          value={selectedVehicle.brand}
                          onChange={(e) => setSelectedVehicle({...selectedVehicle, brand: e.target.value})}
                        >
                          <option value="">Select Brand</option>
                          {[...vehicleData.brands.cars, ...vehicleData.brands.bikes].map((v) => (
                            <option key={v.id} value={v.name}>{v.name}</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-black text-gray-500">Model</label>
                        <input 
                          type="text" 
                          placeholder="e.g. M3 G80"
                          className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:ring-2 focus:ring-neon-red"
                          value={selectedVehicle.model}
                          onChange={(e) => setSelectedVehicle({...selectedVehicle, model: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {wizardStep === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-neon-red/10 text-neon-red flex items-center justify-center text-sm">2</span>
                      Upload ECU Read
                    </h3>
                    <div 
                      {...getRootProps()} 
                      className={`border-2 border-dashed rounded-2xl p-16 flex flex-col items-center justify-center transition-all ${
                        isDragActive ? "border-neon-red bg-neon-red/5" : "border-white/10 hover:border-white/20"
                      }`}
                    >
                      <input {...getInputProps()} />
                      <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                        <Upload className={uploadedFile ? "text-neon-blue" : "text-gray-400"} size={32} />
                      </div>
                      <p className="font-bold">{uploadedFile ? uploadedFile.name : "Drop .bin or .ori file"}</p>
                      <p className="text-xs text-gray-500 mt-1">Max file size: 64MB</p>
                    </div>
                  </div>
                )}

                {wizardStep === 3 && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl font-bold flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-neon-red/10 text-neon-red flex items-center justify-center text-sm">3</span>
                        Select Modifiers
                      </h3>
                      <div className="text-right">
                        <p className="text-[10px] text-gray-500 uppercase font-black">Total Cost</p>
                        <p className="text-xl font-orbitron font-black text-neon-blue">{totalCredits} CREDITS</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {SERVICES_DATA.map((service) => (
                        <button
                          key={service.id}
                          onClick={() => toggleService(service.id)}
                          className={`flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                            selectedServices.includes(service.id) 
                              ? "bg-neon-red/10 border-neon-red shadow-lg shadow-neon-red/10" 
                              : "bg-white/5 border-white/5 hover:border-white/10"
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            selectedServices.includes(service.id) ? "bg-neon-red text-white" : "bg-white/5 text-gray-500"
                          }`}>
                            <Cpu size={20} />
                          </div>
                          <div className="flex-grow">
                            <p className="font-bold text-sm">{service.name}</p>
                            <p className="text-[10px] text-gray-500">{service.creditPrice} Credits</p>
                          </div>
                          {selectedServices.includes(service.id) && <CheckCircle size={16} className="text-neon-red" />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {wizardStep === 4 && (
                  <div className="space-y-8 py-10 text-center max-w-md mx-auto">
                    <div className="w-20 h-20 bg-neon-red/10 rounded-full flex items-center justify-center mx-auto mb-6 text-neon-red">
                      <ShieldCheck size={40} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black italic">CONFIRM ORDER</h3>
                      <p className="text-gray-400 text-sm mt-2">
                        You are about to submit <span className="text-white font-bold">{uploadedFile?.name}</span> for calibration.
                        <br />
                        The total cost of <span className="text-neon-blue font-bold">{totalCredits} Credits</span> will be deducted from your account.
                      </p>
                    </div>
                    
                    <div className="bg-white/5 p-6 rounded-2xl border border-white/5 text-left">
                      <div className="flex justify-between text-xs mb-2">
                        <span className="text-gray-500 font-bold uppercase">Vehicle</span>
                        <span className="text-white font-black">{selectedVehicle.brand} {selectedVehicle.model}</span>
                      </div>
                      <div className="flex justify-between text-xs mb-4">
                        <span className="text-gray-500 font-bold uppercase">Services</span>
                        <span className="text-white font-black text-right">{selectedServices.length} Selected</span>
                      </div>
                      <div className="h-px bg-white/10 mb-4" />
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Total Credit Cost</span>
                        <span className="text-2xl font-orbitron font-black text-neon-red">{totalCredits}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-8 border-t border-white/10 bg-white/5 flex justify-between">
                <button 
                  onClick={() => setWizardStep((prev: number) => prev - 1)}
                  disabled={wizardStep === 1}
                  className="flex items-center gap-2 text-xs font-black uppercase px-6 py-3 rounded-xl hover:bg-white/5 transition-all disabled:opacity-0"
                >
                  <ChevronLeft size={16} /> Backward
                </button>
                
                {wizardStep < 4 ? (
                  <GlowButton 
                    onClick={() => setWizardStep((prev: number) => prev + 1)}
                    disabled={(wizardStep === 1 && !selectedVehicle.model) || (wizardStep === 2 && !uploadedFile) || (wizardStep === 3 && selectedServices.length === 0)}
                    variant="red"
                  >
                    Next Step <ChevronRight size={16} className="ml-2" />
                  </GlowButton>
                ) : (
                  <GlowButton variant="red" className="px-12" onClick={handlePlaceOrder} disabled={isLoading}>
                    {isLoading ? "SUBMITTING..." : "Confirm & Submit Request"}
                  </GlowButton>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DashboardPage;

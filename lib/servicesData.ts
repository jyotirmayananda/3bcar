export interface ServiceItem {
  id: string;
  name: string;
  category: "Performance" | "Software" | "Eco" | "Custom";
  description: string;
  creditPrice: number;
  icon: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  // Performance
  { id: "stage-1", name: "Stage 1", category: "Performance", description: "Standard performance upgrade for original vehicles.", creditPrice: 50, icon: "Gauge" },
  { id: "stage-2", name: "Stage 2", category: "Performance", description: "Increased performance for vehicles with hardware mods.", creditPrice: 75, icon: "Zap" },
  { id: "stage-3", name: "Stage 3", category: "Performance", description: "Bespoke calibration for extensive hardware upgrades.", creditPrice: 150, icon: "Flame" },
  
  // Software Solutions
  { id: "dpf-off", name: "DPF OFF", category: "Software", description: "Diesel Particulate Filter software removal.", creditPrice: 40, icon: "FileText" },
  { id: "egr-off", name: "EGR OFF", category: "Software", description: "Exhaust Gas Recirculation valve disabling.", creditPrice: 30, icon: "FileText" },
  { id: "adblue-off", name: "AdBlue/SCR OFF", category: "Software", description: "AdBlue system software deactivation.", creditPrice: 50, icon: "FileText" },
  { id: "gpf-off", name: "GPF OFF", category: "Software", description: "Gasoline Particulate Filter removal.", creditPrice: 40, icon: "FileText" },
  { id: "evap-off", name: "EVAP OFF", category: "Software", description: "Evaporative Emission Control deactivation.", creditPrice: 30, icon: "FileText" },
  { id: "lambda-off", name: "Lambda/O2 OFF", category: "Software", description: "Oxygen sensor software removal.", creditPrice: 30, icon: "FileText" },
  
  // Custom Features
  { id: "pops-bangs", name: "Pops & Bangs", category: "Custom", description: "Exhaust overrun crackle and pop calibration.", creditPrice: 40, icon: "Music" },
  { id: "launch-control", name: "Launch Control", category: "Custom", description: "Optimized standing start performance.", creditPrice: 30, icon: "Activity" },
  { id: "vmax-removal", name: "Vmax Removal", category: "Custom", description: "Removal of top speed electronic limiter.", creditPrice: 20, icon: "ArrowUpRight" },
  { id: "e85-flexfuel", name: "E85 Flexfuel", category: "Custom", description: "Bio-ethanol fuel compatibility calibration.", creditPrice: 80, icon: "Droplets" },
  { id: "tcu-tune", name: "Gearbox Tune", category: "Custom", description: "Transmission control unit optimization.", creditPrice: 100, icon: "Settings" },
  
  // Others
  { id: "eco-tune", name: "Eco Tune", category: "Eco", description: "Maximum fuel efficiency and response.", creditPrice: 40, icon: "Leaf" },
  { id: "dtc-removal", name: "DTC Removal", category: "Software", description: "Diagnostic Trouble Code deactivation.", creditPrice: 20, icon: "ShieldAlert" },
  { id: "start-stop-off", name: "Start/Stop OFF", category: "Software", description: "Permanent deactivation of idle-stop system.", creditPrice: 10, icon: "Power" },
  { id: "immo-off", name: "Immo OFF", category: "Software", description: "Immobilizer software deactivation.", creditPrice: 60, icon: "Lock" },
];

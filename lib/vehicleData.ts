export interface PerformanceSpecs {
  hp: { original: number; tuned: number };
  torque: { original: number; tuned: number };
}

export interface VehicleOption {
  id: string;
  name: string;
  image?: string;
  specs?: PerformanceSpecs;
  tuningMethod?: "OBD" | "BENCH" | "BOOT";
  zeroToHundred?: { original: string; tuned: string };
  ecuModel?: string;
}

export interface VehicleData {
  types: VehicleOption[];
  brands: Record<string, VehicleOption[]>;
  models: Record<string, VehicleOption[]>;
  generations: Record<string, VehicleOption[]>;
  engines: Record<string, VehicleOption[]>;
}

export const vehicleData: VehicleData = {
  types: [
    { id: "cars", name: "Cars" },
    { id: "bikes", name: "Bikes" },
  ],
  brands: {
    cars: [
      { id: "tata", name: "Tata Motors", image: "https://images.unsplash.com/photo-1549317661-bd348c5b1b4b?auto=format&fit=crop&q=80&w=400" },
      { id: "mahindra", name: "Mahindra", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=400" },
      { id: "maruti", name: "Maruti Suzuki", image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=400" },
      { id: "hyundai", name: "Hyundai", image: "https://images.unsplash.com/photo-1619767886558-efdf259cde1a?auto=format&fit=crop&q=80&w=400" },
      { id: "toyota", name: "Toyota", image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=400" },
      { id: "mercedes", name: "Mercedes-Benz", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=400" },
      { id: "porsche", name: "Porsche", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=400" },
      { id: "audi", name: "Audi", image: "https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&q=80&w=400" },
      { id: "bmw", name: "BMW", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=400" },
      { id: "vw", name: "Volkswagen", image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=400" },
      { id: "landrover", name: "Land Rover", image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=400" },
      { id: "ford", name: "Ford", image: "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?auto=format&fit=crop&q=80&w=400" },
    ],
    bikes: [
      { id: "re", name: "Royal Enfield", image: "https://images.unsplash.com/photo-1627844718626-4c6b9636da76?auto=format&fit=crop&q=80&w=400" },
      { id: "ktm", name: "KTM", image: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=400" },
      { id: "yamaha", name: "Yamaha", image: "https://images.unsplash.com/photo-1622329390233-92040cb8f88d?auto=format&fit=crop&q=80&w=400" },
    ],
  },
  models: {
    tata: [{ id: "nexon", name: "Nexon" }, { id: "harrier", name: "Harrier" }, { id: "safari", name: "Safari" }],
    mahindra: [{ id: "thar", name: "Thar" }, { id: "xuv700", name: "XUV700" }, { id: "scorpio", name: "Scorpio-N" }],
    maruti: [{ id: "swift", name: "Swift" }, { id: "baleno", name: "Baleno" }, { id: "brezza", name: "Brezza" }],
    hyundai: [{ id: "creta", name: "Creta" }, { id: "venue", name: "Venue" }, { id: "verna", name: "Verna" }],
    toyota: [{ id: "fortuner", name: "Fortuner" }, { id: "innova", name: "Innova Hycross" }],
    audi: [{ id: "a4", name: "A4" }, { id: "a6", name: "A6" }, { id: "q5", name: "Q5" }],
    bmw: [{ id: "3series", name: "3 Series" }, { id: "5series", name: "5 Series" }, { id: "x5", name: "X5" }],
    mercedes: [{ id: "cclass", name: "C-Class" }, { id: "eclass", name: "E-Class" }, { id: "gclass", name: "G-Class" }],
    porsche: [{ id: "911", name: "911" }, { id: "cayenne", name: "Cayenne" }, { id: "macan", name: "Macan" }],
    vw: [{ id: "golf", name: "Golf" }, { id: "tiguan", name: "Tiguan" }, { id: "polo", name: "Polo" }],
    landrover: [{ id: "defender", name: "Defender" }, { id: "rangerover", name: "Range Rover" }],
    ford: [{ id: "mustang", name: "Mustang" }, { id: "ranger", name: "Ranger / Endeavour" }],
    re: [{ id: "classic350", name: "Classic 350" }, { id: "himalayan", name: "Himalayan 450" }, { id: "interceptor", name: "Interceptor 650" }],
    ktm: [{ id: "duke390", name: "Duke 390" }, { id: "rc390", name: "RC 390" }],
  },
  generations: {
    nexon: [{ id: "nexon1", name: "Phase 1 (2017-2019)" }, { id: "nexon2", name: "Phase 2 (2020-2023)" }, { id: "nexon3", name: "Phase 3 (2024+)" }],
    harrier: [{ id: "harrier1", name: "BS4 (2019-2020)" }, { id: "harrier2", name: "BS6 (2020+)" }],
    thar: [{ id: "thar1", name: "CRDe (2010-2019)" }, { id: "thar2", name: "2nd Gen (2020+)" }],
    swift: [{ id: "swift3", name: "3rd Gen (2018-2023)" }, { id: "swift4", name: "4th Gen (2024+)" }],
    creta: [{ id: "creta1", name: "1st Gen (2015-2019)" }, { id: "creta2", name: "2nd Gen (2020+)" }],
    classic350: [{ id: "uced", name: "UCE (2009-2021)" }, { id: "jseries", name: "J-Series (2022+)" }],
    // Fallbacks for others
    a4: [{ id: "a4b9", name: "B9 (2016+)" }],
    a6: [{ id: "a6c8", name: "C8 (2018+)" }],
    "3series": [{ id: "g20", name: "G20 (2019+)" }],
    cclass: [{ id: "w205", name: "W205 (2014-2021)" }, { id: "w206", name: "W206 (2021+)" }],
    eclass: [{ id: "w213", name: "W213 (2016+)" }],
    gclass: [{ id: "w463", name: "W463 (2018+)" }],
    "911": [{ id: "992", name: "992 (2019+)" }],
    golf: [{ id: "golf7", name: "Mk7 (2012-2020)" }, { id: "golf8", name: "Mk8 (2020+)" }],
  },
  engines: {
    nexon2: [
      { id: "12revotron", name: "1.2 Revotron Petrol 120hp", specs: { hp: { original: 120, tuned: 145 }, torque: { original: 170, tuned: 230 } } },
      { id: "15revotorq", name: "1.5 Revotorq Diesel 110hp", specs: { hp: { original: 110, tuned: 135 }, torque: { original: 260, tuned: 320 } } },
    ],
    harrier2: [{ id: "20kryotec", name: "2.0 Kryotec Diesel 170hp", specs: { hp: { original: 170, tuned: 210 }, torque: { original: 350, tuned: 440 } } }],
    thar2: [
      { id: "22mhawk", name: "2.2 mHawk Diesel 130hp", specs: { hp: { original: 130, tuned: 170 }, torque: { original: 300, tuned: 380 } } },
      { id: "20mstallion", name: "2.0 mStallion Petrol 150hp", specs: { hp: { original: 150, tuned: 195 }, torque: { original: 320, tuned: 400 } } },
    ],
    swift3: [{ id: "12ddis", name: "1.2 DualJet 90hp", specs: { hp: { original: 90, tuned: 105 }, torque: { original: 113, tuned: 135 } } }],
    creta2: [{ id: "15crdi", name: "1.5 CRDi Diesel 115hp", specs: { hp: { original: 115, tuned: 145 }, torque: { original: 250, tuned: 310 } } }],
    jseries: [{ id: "350j", name: "350cc J1 Engine", specs: { hp: { original: 20, tuned: 24 }, torque: { original: 27, tuned: 32 } } }],
    a4b9: [{ id: "20tfsi", name: "2.0 TFSI 252hp", specs: { hp: { original: 252, tuned: 310 }, torque: { original: 370, tuned: 450 } } }],
    g20: [{ id: "330i", name: "2.0 TwinPower 258hp", specs: { hp: { original: 258, tuned: 320 }, torque: { original: 400, tuned: 510 } } }],
    // Catch-alls for other gens
    nexon1: [{ id: "nexon1-eng1", name: "1.2 Petrol 110hp", specs: { hp: { original: 110, tuned: 130 }, torque: { original: 170, tuned: 210 } } }],
    nexon3: [{ id: "nexon3-eng1", name: "1.2 Revotron Petrol 120hp", specs: { hp: { original: 120, tuned: 145 }, torque: { original: 170, tuned: 230 } } }],
    "baleno-gen1": [{ id: "12kseries", name: "1.2 K-Series Petrol 90hp", specs: { hp: { original: 90, tuned: 105 }, torque: { original: 113, tuned: 135 } } }],
    "brezza-gen1": [{ id: "15kseries", name: "1.5 K-Series Petrol 103hp", specs: { hp: { original: 103, tuned: 120 }, torque: { original: 138, tuned: 165 } } }],
    w205: [
      { id: "c200", name: "C200 1.5 EQ Boost 184hp", specs: { hp: { original: 184, tuned: 220 }, torque: { original: 280, tuned: 360 } }, tuningMethod: "OBD", zeroToHundred: { original: "7.7s", tuned: "6.8s" }, ecuModel: "Bosch MED17.7.7" },
      { id: "c220d", name: "C220d 2.0 Diesel 194hp", specs: { hp: { original: 194, tuned: 245 }, torque: { original: 400, tuned: 500 } }, tuningMethod: "OBD", zeroToHundred: { original: "6.9s", tuned: "6.2s" }, ecuModel: "Bosch MD1CP001" },
    ],
    w463: [
      { id: "g63", name: "G63 AMG 4.0 V8 585hp", specs: { hp: { original: 585, tuned: 700 }, torque: { original: 850, tuned: 1000 } }, tuningMethod: "BENCH", zeroToHundred: { original: "4.5s", tuned: "3.9s" }, ecuModel: "Bosch MG1CP002" },
    ],
    "992": [
      { id: "carrera", name: "Carrera 3.0T 385hp", specs: { hp: { original: 385, tuned: 480 }, torque: { original: 450, tuned: 600 } }, tuningMethod: "BENCH", zeroToHundred: { original: "4.2s", tuned: "3.6s" }, ecuModel: "Bosch MG1CP007" },
    ],
    golf8: [
      { id: "gti", name: "GTI 2.0 TSI 245hp", specs: { hp: { original: 245, tuned: 310 }, torque: { original: 370, tuned: 480 } }, tuningMethod: "OBD", zeroToHundred: { original: "6.2s", tuned: "5.4s" }, ecuModel: "Simos 19.6" },
    ],
  },
};

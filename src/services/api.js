const bikeProducts = [
  {
    id: 1,
    title: "Pro Motorcycle Helmet",
    brand: "AeroGear",
    description: "Lightweight aerodynamic motorcycle helmet with excellent ventilation and a polycarbonate shell.",
    price: 89.99,
    rating: 4.8,
    stock: 25,
    thumbnail: "/moto_helmet.png",
    category: "Helmets"
  },
  {
    id: 2,
    title: "Motorcycle Tires (Pair)",
    brand: "TrailBlaze",
    description: "Durable motorcycle tires with aggressive tread for superior off-road and on-road grip.",
    price: 65.50,
    rating: 4.6,
    stock: 40,
    thumbnail: "/moto_tire.png",
    category: "Tires"
  },
  {
    id: 3,
    title: "Hydraulic Disc Brakes",
    brand: "StopFast",
    description: "High-performance hydraulic disc brake set for reliable stopping power in any weather condition.",
    price: 120.00,
    rating: 4.9,
    stock: 15,
    thumbnail: "/moto_brakes.png",
    category: "Brakes"
  },
  {
    id: 4,
    title: "Heavy Duty Drive Chain",
    brand: "LinkMaster",
    description: "Robust and smooth-shifting heavy duty motorcycle chain with anti-rust coating.",
    price: 35.99,
    rating: 4.7,
    stock: 50,
    thumbnail: "/spark_plug.png",
    category: "Engine Parts"
  },
  {
    id: 5,
    title: "Rechargeable LED Light Set",
    brand: "LumenRider",
    description: "Ultra-bright 800 lumen front and rear LED light set with USB fast charging.",
    price: 45.00,
    rating: 4.5,
    stock: 30,
    thumbnail: "/led_headlight.png",
    category: "Accessories"
  },
  {
    id: 6,
    title: "Ergonomic Handlebar Grips",
    brand: "GripPro",
    description: "Comfortable, shock-absorbing handlebar grips designed to reduce hand fatigue on long rides.",
    price: 18.50,
    rating: 4.4,
    stock: 60,
    thumbnail: "/leather_seat.png",
    category: "Accessories"
  },
  {
    id: 7,
    title: "Comfort Gel Seat",
    brand: "PlushRide",
    description: "Wide gel motorcycle memory foam seat for maximum comfort during urban commuting and touring.",
    price: 49.99,
    rating: 4.3,
    stock: 20,
    thumbnail: "/leather_seat.png",
    category: "Accessories"
  },
  {
    id: 8,
    title: "Alloy Foot Pegs",
    brand: "GripPlatform",
    description: "Durable aluminum alloy foot pegs with anti-slip pins for secure footwear grip.",
    price: 32.00,
    rating: 4.6,
    stock: 35,
    thumbnail: "/spark_plug.png",
    category: "Accessories"
  },
  {
    id: 9,
    title: "Heavy Duty U-Lock",
    brand: "SecureVault",
    description: "High-security steel U-Lock with mounting bracket and two laser-cut keys.",
    price: 55.00,
    rating: 4.8,
    stock: 25,
    thumbnail: "/black_helmet.png",
    category: "Accessories"
  },
  {
    id: 10,
    title: "Portable Mini Pump",
    brand: "AirMax",
    description: "Compact high-pressure mini pump compatible with Presta and Schrader valves.",
    price: 22.99,
    rating: 4.5,
    stock: 45,
    thumbnail: "/sport_tire.png",
    category: "Accessories"
  },
  {
    id: 11,
    title: "Full Face Carbon Helmet",
    brand: "AeroGear",
    description: "Premium carbon fiber full face helmet for ultimate protection and weight reduction.",
    price: 299.99,
    rating: 4.9,
    stock: 12,
    thumbnail: "/black_helmet.png",
    category: "Helmets"
  },
  {
    id: 12,
    title: "Classic Open Face Helmet",
    brand: "RetroRider",
    description: "Vintage style open face helmet with modern safety standards.",
    price: 129.99,
    rating: 4.5,
    stock: 20,
    thumbnail: "/black_helmet.png",
    category: "Helmets"
  },
  {
    id: 13,
    title: "Street Performance Tires",
    brand: "GripMaster",
    description: "Sticky compound street tires for sport bikes with excellent cornering grip.",
    price: 185.00,
    rating: 4.8,
    stock: 30,
    thumbnail: "/sport_tire.png",
    category: "Tires"
  },
  {
    id: 14,
    title: "Touring Tires (Set)",
    brand: "Endurance",
    description: "Long-lasting touring tires designed for high mileage and wet weather performance.",
    price: 210.00,
    rating: 4.7,
    stock: 15,
    thumbnail: "/sport_tire.png",
    category: "Tires"
  },
  {
    id: 15,
    title: "High-Performance Spark Plugs",
    brand: "IgnitePro",
    description: "Iridium spark plugs deliver maximum power and enhanced engine efficiency.",
    price: 24.99,
    rating: 4.8,
    stock: 100,
    thumbnail: "/spark_plug.png",
    category: "Engine Parts"
  },
  {
    id: 16,
    title: "Premium Oil Filter",
    brand: "CleanEngine",
    description: "High-capacity oil filter catches 99% of contaminants to keep your engine safe.",
    price: 14.50,
    rating: 4.9,
    stock: 80,
    thumbnail: "/spark_plug.png",
    category: "Engine Parts"
  },
  {
    id: 17,
    title: "Sintered Brake Pads",
    brand: "StopFast",
    description: "Sintered metal brake pads offering strong bite and fade resistance.",
    price: 45.00,
    rating: 4.7,
    stock: 45,
    thumbnail: "/brake_pads.png",
    category: "Brakes"
  },
  {
    id: 18,
    title: "DOT 4 Brake Fluid",
    brand: "LiquidStop",
    description: "High-boiling point DOT 4 brake fluid for consistent lever feel.",
    price: 12.99,
    rating: 4.8,
    stock: 60,
    thumbnail: "/brake_pads.png",
    category: "Brakes"
  }
];

export const getProducts = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ products: bikeProducts });
    }, 500); // Simulate network delay
  });
};

export const getProductById = async (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = bikeProducts.find(p => p.id === Number(id));
      if (product) {
        resolve(product);
      } else {
        reject(new Error('Product not found'));
      }
    }, 300);
  });
};

export const siteConfig = {
  name: "TTB Technologies Pvt. Ltd.",
  shortName: "TTB Technologies",
  description:
    "Leading manufacturer of CNC Router Machines, Laser Cutting Machines, and Industrial Engraving Systems. Precision engineering for wood, metal, acrylic, and stone.",
  url: "https://www.ttbtechnologies.co.in",
  ogImage: "/og-image.jpg",
  founder: "Subhotosh Roy",
  founderRole: "CEO & Director",
  established: "2024",
  employees: "11-25",
  gstin: "18AALCT3479Q1Z9",
  cin: "U46595AS2024PTC027169",
  iec: "AALCT3479Q",
  phone: "+91 80477 82236",
  whatsapp: "+918047782236",
  email: "info@ttbtechnologies.co.in",
  address: {
    street: "Amingaon, DC Office Road",
    city: "North Guwahati",
    pincode: "781031",
    district: "Kamrup",
    state: "Assam",
    country: "India",
    full: "Amingaon, DC Office Road, North Guwahati - 781031, Kamrup, Assam, India",
    mapUrl: "https://maps.google.com/?q=26.192415,91.674628",
    lat: 26.192415,
    lng: 91.674628,
  },
  social: {
    facebook: "https://www.facebook.com/ttbtechnologies",
    linkedin: "https://www.linkedin.com/company/ttbtechnologies",
    twitter: "https://twitter.com/ttbtechnologies",
    youtube: "https://www.youtube.com/@ttbtechnologies",
  },
  banker: "HDFC Bank",
  paymentModes: ["Cash", "Credit Card", "Cheque", "DD", "Online"],
  shipmentMode: "By Road",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Products",
    href: "/products",
    children: [
      {
        label: "Laser Cutting Machines",
        href: "/products/laser-cutting-machines",
      },
      {
        label: "CNC Wood Router Machines",
        href: "/products/cnc-wood-router-machines",
      },
      { label: "CNC Router Machines", href: "/products/cnc-router-machines" },
      {
        label: "Laser Engraving Machines",
        href: "/products/laser-engraving-machines",
      },
      {
        label: "Acrylic Laser Cutting Machines",
        href: "/products/acrylic-laser-cutting-machines",
      },
      {
        label: "CNC Stone Engraving Machines",
        href: "/products/cnc-stone-engraving-machines",
      },
      {
        label: "Metal Engraving Machines",
        href: "/products/metal-engraving-machines",
      },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export type ProductCategory = {
  slug: string;
  name: string;
  description: string;
  image: string;
  products: Product[];
};

export type Product = {
  slug: string;
  name: string;
  price: string;
  image: string;
  specs: Record<string, string>;
  description: string;
  category: string;
};

export const productCategories: ProductCategory[] = [
  {
    slug: "laser-cutting-machines",
    name: "Laser Cutting Machines",
    description:
      "High-precision CO2 and fiber laser cutting machines for MDF, acrylic, metal, and more. Engineered for speed, accuracy, and industrial-grade performance.",
    image: "/images/categories/laser-cutting.jpg",
    products: [
      {
        slug: "single-head-laser-cutting-machine",
        name: "Single Head Laser Cutting Machine",
        price: "₹2,95,000",
        image: "/images/products/single-head-laser.jpg",
        category: "laser-cutting-machines",
        description:
          "A versatile single-head CO2 laser cutting machine ideal for MDF, acrylic, wood, and other non-metal materials. Features a robust frame and high-speed cutting capability.",
        specs: {
          "Laser Power": "130 W",
          Model: "TTB 1390 LASER",
          "Cutting Material": "MDF, Acrylic, Wood",
          Cooling: "Water Cooling",
        },
      },
      {
        slug: "co2-laser-cutting-machine",
        name: "CO2 Laser Cutting Machine",
        price: "₹3,30,000",
        image: "/images/products/co2-laser-cutting.jpg",
        category: "laser-cutting-machines",
        description:
          "Dual-purpose CO2 laser cutting machine for precision cuts on MDF, acrylic, leather, and fabric. Built for continuous industrial use.",
        specs: {
          "Laser Power": "100 W",
          Model: "Laser Cutting Machine",
          "Cutting Material": "MDF, Acrylic",
          "Working Area": "1300 x 900 mm",
        },
      },
      {
        slug: "laser-metal-cutting-machine",
        name: "Laser Metal Cutting Machine",
        price: "₹16,50,000",
        image: "/images/products/laser-metal-cutting.jpg",
        category: "laser-cutting-machines",
        description:
          "High-power fiber laser metal cutting machine capable of cutting stainless steel, carbon steel, aluminum, and other metals with exceptional precision.",
        specs: {
          "Working Area": "3000 x 1500 mm",
          "Laser Power": "3000 W",
          "Max Cutting Thickness": "130 mm",
          Type: "Fiber Laser",
        },
      },
      {
        slug: "single-head-co2-laser-cutting-machine",
        name: "Single Head CO2 Laser Cutting Machine",
        price: "₹5,10,000",
        image: "/images/products/single-head-co2-laser.jpg",
        category: "laser-cutting-machines",
        description:
          "Premium single-head CO2 laser machine with industrial chiller cooling system, designed for extended operations on acrylic and MDF.",
        specs: {
          Model: "TTB 1325",
          "Cutting Material": "Acrylic, MDF",
          "Cooling Mode": "Industrial Chiller",
          "Working Area": "1300 x 2500 mm",
        },
      },
      {
        slug: "mdf-laser-cutting-machine",
        name: "MDF Laser Cutting Machine",
        price: "₹3,00,000",
        image: "/images/products/mdf-laser-cutting.jpg",
        category: "laser-cutting-machines",
        description:
          "Automatic MDF laser cutting machine with high-speed processing. Ideal for furniture, signage, and interior decoration industries.",
        specs: {
          "Automation Grade": "Automatic",
          Type: "MDF Laser Cutting Machine",
          "Cutting Material": "Wood, MDF",
          "Laser Power": "100 W",
        },
      },
    ],
  },
  {
    slug: "cnc-wood-router-machines",
    name: "CNC Wood Router Machines",
    description:
      "Professional-grade CNC wood routers for carving, engraving, and cutting. Perfect for furniture making, sign production, and woodworking shops.",
    image: "/images/categories/cnc-wood-router.jpg",
    products: [
      {
        slug: "woodworking-cnc-router",
        name: "Woodworking CNC Router",
        price: "₹5,00,000",
        image: "/images/products/woodworking-cnc-router.jpg",
        category: "cnc-wood-router-machines",
        description:
          "High-performance 3-axis CNC router with 6 kW spindle for professional woodworking. Precision carving and cutting for furniture, cabinets, and decorative work.",
        specs: {
          "X-Y Axis Working Area": "1300 x 2500 mm",
          "Z Axis Working Area": "300 mm",
          "Spindle Power": "6 kW",
          "Machine Type": "3 Axis",
        },
      },
      {
        slug: "cnc-router-woodworking-machine",
        name: "CNC Router Woodworking Machine",
        price: "₹5,50,000",
        image: "/images/products/cnc-router-woodworking.jpg",
        category: "cnc-wood-router-machines",
        description:
          "Versatile CNC woodworking router with 4x8 feet working area. Equipped with a powerful 6 kW spindle for demanding production environments.",
        specs: {
          "Working Area": "4 x 8 feet",
          "Spindle Power": "6 kW",
          Model: "TTB 1325 A",
          "Machine Type": "3 Axis",
        },
      },
      {
        slug: "cnc-wood-carving-machine",
        name: "CNC Wood Carving Machine",
        price: "₹4,50,000",
        image: "/images/products/cnc-wood-carving.jpg",
        category: "cnc-wood-router-machines",
        description:
          "Dedicated CNC wood carving machine with fine detail capability. Ideal for intricate designs, relief carving, and artistic woodwork.",
        specs: {
          "X-Y Axis Working Area": "1300 x 2500 mm",
          "Z Axis Working Area": "300 mm",
          "Spindle Power": "6 kW",
          Precision: "High",
        },
      },
      {
        slug: "wood-cnc-router-with-t-slot-table",
        name: "Wood CNC Router with T-Slot Table",
        price: "₹4,50,000",
        image: "/images/products/cnc-t-slot.jpg",
        category: "cnc-wood-router-machines",
        description:
          "Compact CNC router with T-slot table for secure workpiece clamping. Designed for small to medium woodworking operations with exceptional accuracy.",
        specs: {
          "X-Y Axis Working Area": "1300 x 1300 mm",
          "Z Axis Working Area": "150 mm",
          "Spindle Power": "3 kW",
          "Table Type": "T-Slot",
        },
      },
      {
        slug: "ttb-1325-white-cnc-wood-router",
        name: "TTB 1325 White CNC Wood Router Machine",
        price: "₹4,10,000",
        image: "/images/products/ttb-1325-white.jpg",
        category: "cnc-wood-router-machines",
        description:
          "Sleek white-body CNC wood router with 3.5 kW spindle. A reliable workhorse for sign-making, furniture production, and woodwork businesses.",
        specs: {
          "X-Y Axis Working Area": "1300 x 2500 mm",
          "Z Axis Working Area": "150 mm",
          "Spindle Power": "3.5 kW",
          Model: "TTB 1325",
        },
      },
    ],
  },
  {
    slug: "cnc-router-machines",
    name: "CNC Router Machines",
    description:
      "Multi-purpose CNC router machines for wood, acrylic, and composite materials. Built for high-volume production with industrial-grade components.",
    image: "/images/categories/cnc-router.jpg",
    products: [
      {
        slug: "double-head-cnc-router-machine",
        name: "Double Head CNC Router Machine",
        price: "₹5,50,000",
        image: "/images/products/double-head-cnc.jpg",
        category: "cnc-router-machines",
        description:
          "Dual-spindle CNC router for doubling your production output. Both heads work simultaneously for maximum efficiency.",
        specs: {
          "Working Area": "4 x 8 feet",
          "Machine Type": "3 Axis",
          "Spindle Power": "6 kW",
          Heads: "Double",
        },
      },
      {
        slug: "ttb-cnc-wood-router-machine",
        name: "TTB CNC Wood Router Machine",
        price: "₹5,15,000",
        image: "/images/products/ttb-cnc-wood-router.jpg",
        category: "cnc-router-machines",
        description:
          "Professional CNC router with 4.5 kW spindle and large working area. Ideal for batch production and complex CNC operations.",
        specs: {
          "X-Y Axis Working Area": "1300 x 2500 mm",
          "Z Axis Working Area": "300 mm",
          "Spindle Power": "4.5 kW",
          Build: "Heavy-Duty",
        },
      },
      {
        slug: "4-5kw-cnc-router-wood-carving-machine",
        name: "4.5 KW CNC Router Wood Carving Machine",
        price: "₹3,75,000",
        image: "/images/products/4-5kw-cnc-router.jpg",
        category: "cnc-router-machines",
        description:
          "Cost-effective CNC router with 4.5 kW spindle. An excellent entry point for businesses looking to add CNC capabilities.",
        specs: {
          "X-Y Axis Working Area": "1300 x 2500 mm",
          "Z Axis Working Area": "300 mm",
          "Spindle Power": "4.5 kW",
          Application: "Wood Carving",
        },
      },
      {
        slug: "ttb-cnc-wood-acrylic-carving-router",
        name: "TTB CNC Wood & Acrylic Carving Router",
        price: "₹5,50,000",
        image: "/images/products/wood-acrylic-router.jpg",
        category: "cnc-router-machines",
        description:
          "Versatile CNC router designed for both wood and acrylic carving with a powerful 6 kW spindle. Perfect for sign shops and fabrication studios.",
        specs: {
          "X-Y Axis Working Area": "1300 x 2500 mm",
          "Z Axis Working Area": "300 mm",
          "Spindle Power": "6 kW",
          Materials: "Wood, Acrylic",
        },
      },
      {
        slug: "ttb-6kw-cnc-router-wood-carving",
        name: "TTB 6 KW CNC Router Wood Carving Machine",
        price: "₹4,50,000",
        image: "/images/products/6kw-cnc-router.jpg",
        category: "cnc-router-machines",
        description:
          "Heavy-duty 6 kW CNC router for demanding woodworking applications. Designed for continuous operation in commercial environments.",
        specs: {
          "X-Y Axis Working Area": "1300 x 2500 mm",
          "Z Axis Working Area": "300 mm",
          "Spindle Power": "6 kW",
          Grade: "Industrial",
        },
      },
    ],
  },
  {
    slug: "laser-engraving-machines",
    name: "Laser Engraving Machines",
    description:
      "Professional CO2 and fiber laser engraving machines for detailed marking on leather, wood, glass, metal, and more.",
    image: "/images/categories/laser-engraving.jpg",
    products: [
      {
        slug: "co2-single-head-laser-engraving-machine",
        name: "CO2 Single Head Laser Engraving Machine",
        price: "₹3,50,000",
        image: "/images/products/co2-engraving.jpg",
        category: "laser-engraving-machines",
        description:
          "High-speed CO2 laser engraving machine with 100W power. Delivers crisp, detailed engravings on wood, acrylic, leather, and more.",
        specs: {
          "Laser Power": "100 W",
          "Engraving Speed": "1000 mm/s",
          "Engraving Area": "48 x 36 inches",
          "Laser Type": "CO2",
        },
      },
      {
        slug: "white-co2-laser-engraving-machine",
        name: "White CO2 Laser Engraving Machine",
        price: "₹2,70,000",
        image: "/images/products/white-co2-engraving.jpg",
        category: "laser-engraving-machines",
        description:
          "Compact and efficient CO2 laser engraving machine designed for leather, fabric, and small-format engraving tasks.",
        specs: {
          "Laser Type": "CO2",
          "Laser Power": "100 W",
          "Primary Application": "Leather",
          "Body Color": "White",
        },
      },
      {
        slug: "sheet-metal-laser-cutting-machine",
        name: "Sheet Metal Laser Cutting Machine",
        price: "₹15,50,000",
        image: "/images/products/sheet-metal-laser.jpg",
        category: "laser-engraving-machines",
        description:
          "Industrial-grade fiber laser for sheet metal cutting. High power and precision for steel, aluminum, brass, and copper fabrication.",
        specs: {
          "Working Area": "3000 x 1500 mm",
          "Laser Power": "3000 W",
          "Max Cutting Thickness": "130 mm",
          Type: "Fiber Laser",
        },
      },
    ],
  },
  {
    slug: "acrylic-laser-cutting-machines",
    name: "Acrylic Laser Cutting Machines",
    description:
      "Specialized CO2 laser machines optimized for clean, polished acrylic cutting and engraving with minimal waste.",
    image: "/images/categories/acrylic-laser.jpg",
    products: [
      {
        slug: "acrylic-120w-co2-laser-cutting-machine",
        name: "Acrylic 120W CO2 Laser Cutting Machine",
        price: "₹3,50,000",
        image: "/images/products/acrylic-120w.jpg",
        category: "acrylic-laser-cutting-machines",
        description:
          "High-power 120W CO2 laser cutting machine optimized for acrylic. Delivers clean, flame-polished edges for signage and display production.",
        specs: {
          "Cutting Speed": "1500 mm/s",
          "Laser Power": "90 W",
          Model: "TTB 1390",
          Material: "Acrylic",
        },
      },
      {
        slug: "acrylic-100w-co2-laser-cutting-machine",
        name: "Acrylic 100W CO2 Laser Cutting Machine",
        price: "₹3,40,000",
        image: "/images/products/acrylic-100w.jpg",
        category: "acrylic-laser-cutting-machines",
        description:
          "Automatic acrylic laser cutting machine with 100W CO2 laser. Fully automatic operation for high-volume acrylic processing.",
        specs: {
          "Automation Grade": "Automatic",
          "Laser Power": "100 W",
          "Cutting Material": "Acrylic",
          Control: "DSP",
        },
      },
    ],
  },
  {
    slug: "cnc-stone-engraving-machines",
    name: "CNC Stone Engraving Machines",
    description:
      "Rugged CNC machines for stone carving, engraving, and routing. Built for granite, marble, and heavy stone work.",
    image: "/images/categories/stone-engraving.jpg",
    products: [
      {
        slug: "ttb-1325-stone-wood-router-machine",
        name: "TTB 1325 Stone & Wood Router Machine",
        price: "₹4,50,000",
        image: "/images/products/stone-wood-router.jpg",
        category: "cnc-stone-engraving-machines",
        description:
          "Dual-purpose CNC router for both stone and wood processing. Heavy-duty frame with 6 kW spindle for demanding applications.",
        specs: {
          "X-Y Axis Working Area": "1500 x 3000 mm",
          "Z Axis Working Area": "300 mm",
          "Spindle Power": "6 kW",
          Materials: "Stone, Wood",
        },
      },
      {
        slug: "rotary-cnc-wood-engraving-machine",
        name: "Rotary CNC Wood Engraving Machine",
        price: "₹4,50,000",
        image: "/images/products/rotary-cnc.jpg",
        category: "cnc-stone-engraving-machines",
        description:
          "CNC engraving machine with rotary axis capability for cylindrical and flat workpieces. Ideal for column carving and 3D engravings.",
        specs: {
          "X-Y Axis Working Area": "1300 x 2500 mm",
          "Z Axis Working Area": "300 mm",
          "Spindle Power": "6 kW",
          Feature: "Rotary Axis",
        },
      },
    ],
  },
  {
    slug: "metal-engraving-machines",
    name: "Metal Engraving Machines",
    description:
      "Precision CNC metal engraving machines for industrial marking, mold making, and decorative metal work.",
    image: "/images/categories/metal-engraving.jpg",
    products: [
      {
        slug: "cnc-metal-engraving-machine",
        name: "CNC Metal Engraving Machine",
        price: "₹3,20,000",
        image: "/images/products/cnc-metal-engraving.jpg",
        category: "metal-engraving-machines",
        description:
          "3-axis CNC metal engraving machine with large working area. Suitable for mold making, nameplate engraving, and precision metal work.",
        specs: {
          "X-Y Axis Working Area": "1300 x 2500 mm",
          "Machine Type": "3 Axis",
          "Working Area": "1300 x 2500 mm",
          Application: "Metal Engraving",
        },
      },
    ],
  },
];

export const allProducts: Product[] = productCategories.flatMap(
  (c) => c.products,
);

export const testimonials = [
  {
    name: "Bijay Mangal Jamatia",
    location: "Agartala, Tripura",
    rating: 5,
    product: "CNC Wood Router",
    review:
      "Excellent machine quality and outstanding after-sales support. The CNC Wood Router has transformed our production capacity significantly.",
    date: "October 2025",
  },
  {
    name: "Saddam Hussain",
    location: "Barpeta, Assam",
    rating: 5,
    product: "CNC Wood Carving Machine",
    review:
      "Very satisfied with the purchase. The machine delivers precise cuts consistently, and the team was extremely helpful during setup.",
    date: "September 2025",
  },
  {
    name: "Rajesh Kumar",
    location: "Guwahati, Assam",
    rating: 5,
    product: "CO2 Laser Cutting Machine",
    review:
      "Best investment for our signage business. Clean cuts, fast processing, and reliable performance day after day.",
    date: "November 2025",
  },
];

export const industries = [
  { name: "Furniture & Woodworking", icon: "Armchair" as const },
  { name: "Signage & Advertising", icon: "Megaphone" as const },
  { name: "Stone & Marble", icon: "Mountain" as const },
  { name: "Metal Fabrication", icon: "Wrench" as const },
  { name: "Acrylic & Plastics", icon: "Layers" as const },
  { name: "Interior Design", icon: "Home" as const },
  { name: "Automotive Parts", icon: "Car" as const },
  { name: "Jewelry & Gifts", icon: "Gem" as const },
];

export const stats = [
  { label: "Machines Delivered", value: "500+", icon: "Package" as const },
  { label: "Happy Clients", value: "300+", icon: "Users" as const },
  { label: "States Served", value: "15+", icon: "MapPin" as const },
  { label: "Years Experience", value: "10+", icon: "Award" as const },
];

export const whyChooseUs = [
  {
    title: "Superior Quality & Craftsmanship",
    description:
      "Every machine is built with precision-engineered components and undergoes rigorous quality testing before delivery.",
    icon: "Shield" as const,
  },
  {
    title: "Competitive Pricing",
    description:
      "Direct manufacturer pricing with no middlemen, ensuring you get the best value for your investment.",
    icon: "IndianRupee" as const,
  },
  {
    title: "On-Time Delivery",
    description:
      "We respect your timelines. Every order is dispatched on schedule with real-time tracking updates.",
    icon: "Clock" as const,
  },
  {
    title: "Expert Technical Support",
    description:
      "Our team of skilled technicians provides installation, training, and ongoing maintenance support.",
    icon: "Headphones" as const,
  },
  {
    title: "Industry Compliance",
    description:
      "All machines meet safety standards and industry regulations for worry-free operation.",
    icon: "CheckCircle" as const,
  },
  {
    title: "Customer Satisfaction Focus",
    description:
      "92% response rate and dedicated after-sales support ensure your success is our priority.",
    icon: "Heart" as const,
  },
];

export const processSteps = [
  {
    step: 1,
    title: "Consultation",
    description:
      "Share your requirements and we help you select the perfect machine for your needs.",
  },
  {
    step: 2,
    title: "Quotation",
    description:
      "Receive a detailed quote with specifications, pricing, and delivery timeline.",
  },
  {
    step: 3,
    title: "Manufacturing",
    description:
      "Your machine is precision-built with quality checks at every stage.",
  },
  {
    step: 4,
    title: "Delivery & Setup",
    description:
      "Safe delivery to your location with professional installation and calibration.",
  },
  {
    step: 5,
    title: "Training",
    description:
      "Comprehensive operator training to ensure you get maximum productivity.",
  },
  {
    step: 6,
    title: "Ongoing Support",
    description:
      "Lifetime technical support with readily available spare parts and service.",
  },
];

export const faqs = [
  {
    question: "What types of materials can your CNC routers cut?",
    answer:
      "Our CNC routers can process a wide range of materials including wood, MDF, plywood, acrylic, PVC, foam, aluminum composite panels, and soft metals depending on the model and spindle power.",
  },
  {
    question: "Do you provide installation and training?",
    answer:
      "Yes, we provide professional on-site installation, calibration, and comprehensive operator training with every machine purchase. Our technical team ensures you're fully operational before handover.",
  },
  {
    question: "What is the warranty period for your machines?",
    answer:
      "All our machines come with a standard warranty covering manufacturing defects. Extended warranty and annual maintenance contracts are also available.",
  },
  {
    question: "Do you ship across India?",
    answer:
      "Yes, we deliver to all states across India via road transport. Machines are carefully packaged and shipped with insurance for complete peace of mind.",
  },
  {
    question: "Can I get a custom machine configuration?",
    answer:
      "Absolutely. We can customize working area dimensions, spindle power, controller type, and other specifications to match your specific requirements.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept Cash, Credit Card, Cheque, DD, and Online bank transfers. Flexible payment terms are available for bulk orders.",
  },
];

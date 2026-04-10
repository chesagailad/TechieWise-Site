import { Product } from "@/lib/types";

export const products: Product[] = [
  // DESKTOPS
  {
    id: "desktop-full-set",
    slug: "desktop-full-set",
    name: "Complete Desktop Set",
    description:
      "Full desktop setup including tower, monitor, keyboard, and mouse. Perfect for home or office use.",
    longDescription:
      "Get everything you need to start computing in one affordable package. This complete desktop set includes a reliable tower PC, a crisp monitor, keyboard, and mouse. Ideal for everyday tasks like browsing, email, documents, and light media consumption. Each unit is thoroughly tested and quality-checked before shipping.",
    price: 950,
    image: "/products/desktop-full-set.jpg",
    category: "Desktops",
    categorySlug: "desktops",
    rating: 4.5,
    reviewCount: 24,
    inStock: true,
    condition: "preloved",
    specs: {
      "Form Factor": "Tower + Monitor Bundle",
      Includes: "Tower, Monitor, Keyboard, Mouse",
      Condition: "Preloved - Tested & Working",
      Warranty: "30-day warranty",
    },
    featured: true,
  },
  {
    id: "core-i7-desktop",
    slug: "core-i7-desktop",
    name: "Core i7 Desktop PC",
    description:
      "Powerful Intel Core i7 desktop for demanding tasks. Great for multitasking, media editing, and more.",
    longDescription:
      "Step up to serious performance with this Intel Core i7 desktop PC. Whether you're handling heavy multitasking, editing photos and videos, or running business applications, this machine delivers. Comes with ample RAM and storage to keep things running smoothly.",
    price: 4000,
    originalPrice: 5500,
    image: "/products/core-i7.jpg",
    category: "Desktops",
    categorySlug: "desktops",
    rating: 4.8,
    reviewCount: 31,
    inStock: true,
    condition: "refurbished",
    specs: {
      Processor: "Intel Core i7",
      RAM: "8GB DDR3",
      Storage: "500GB HDD",
      OS: "Windows 10 Pro",
    },
    featured: true,
    dealOfDay: true,
  },
  {
    id: "core-i5-desktop",
    slug: "core-i5-desktop",
    name: "Core i5 Desktop PC",
    description:
      "Reliable Intel Core i5 desktop. Excellent balance of performance and value for everyday computing.",
    longDescription:
      "The Intel Core i5 desktop offers the perfect middle ground between performance and price. Ideal for office work, studying, and general use. Runs smoothly with multiple browser tabs, office applications, and streaming simultaneously.",
    price: 3300,
    originalPrice: 4200,
    image: "/products/core-i5.jpg",
    category: "Desktops",
    categorySlug: "desktops",
    rating: 4.6,
    reviewCount: 42,
    inStock: true,
    condition: "refurbished",
    specs: {
      Processor: "Intel Core i5",
      RAM: "4GB DDR3",
      Storage: "500GB HDD",
      OS: "Windows 10 Pro",
    },
    featured: true,
  },
  {
    id: "core-i3-desktop",
    slug: "core-i3-desktop",
    name: "Core i3 Desktop PC",
    description:
      "Affordable Intel Core i3 desktop. Perfect for basic computing, browsing, and office tasks.",
    price: 3000,
    originalPrice: 3800,
    image: "/products/core-i3.jpg",
    category: "Desktops",
    categorySlug: "desktops",
    rating: 4.4,
    reviewCount: 56,
    inStock: true,
    condition: "refurbished",
    specs: {
      Processor: "Intel Core i3",
      RAM: "4GB DDR3",
      Storage: "320GB HDD",
      OS: "Windows 10",
    },
  },

  // MONITORS
  {
    id: "new-22-inch-monitor",
    slug: "new-22-inch-monitor",
    name: '22" LED Monitor (New)',
    description:
      "Brand new 22-inch LED monitor with crisp visuals. Perfect for work or entertainment.",
    price: 1450,
    image: "/products/monitor-22-new.jpg",
    category: "Monitors",
    categorySlug: "monitors",
    rating: 4.7,
    reviewCount: 18,
    inStock: true,
    condition: "new",
    specs: {
      Size: '22"',
      Type: "LED",
      Resolution: "1920 x 1080 (Full HD)",
      Condition: "Brand New",
    },
    newArrival: true,
  },
  {
    id: "new-19-inch-monitor",
    slug: "new-19-inch-monitor",
    name: '19" LED Monitor (New)',
    description:
      "Brand new 19-inch LED monitor. Compact and energy efficient for everyday use.",
    price: 1000,
    image: "/products/monitor-19-new.jpg",
    category: "Monitors",
    categorySlug: "monitors",
    rating: 4.5,
    reviewCount: 22,
    inStock: true,
    condition: "new",
    specs: {
      Size: '19"',
      Type: "LED",
      Resolution: "1366 x 768",
      Condition: "Brand New",
    },
    newArrival: true,
  },
  {
    id: "22-inch-second-hand",
    slug: "22-inch-second-hand-monitor",
    name: '22" Monitor (Preloved)',
    description:
      "Quality preloved 22-inch monitor at an unbeatable price. Fully tested and working.",
    price: 1100,
    originalPrice: 1450,
    image: "/products/monitor-22-used.jpg",
    category: "Monitors",
    categorySlug: "monitors",
    rating: 4.3,
    reviewCount: 15,
    inStock: true,
    condition: "preloved",
    specs: {
      Size: '22"',
      Type: "LCD/LED",
      Resolution: "1920 x 1080",
      Condition: "Preloved - Tested",
    },
  },
  {
    id: "20-inch-monitor",
    slug: "20-inch-monitor",
    name: '20" Monitor (Preloved)',
    description:
      "Affordable 20-inch preloved monitor. Great as a secondary display or budget primary screen.",
    price: 750,
    originalPrice: 1000,
    image: "/products/monitor-20-used.jpg",
    category: "Monitors",
    categorySlug: "monitors",
    rating: 4.2,
    reviewCount: 20,
    inStock: true,
    condition: "preloved",
  },

  // MEMORY (RAM)
  {
    id: "ddr3-4g",
    slug: "ddr3-4gb-ram",
    name: "DDR3 4GB RAM",
    description:
      "4GB DDR3 RAM module. Upgrade your PC's performance with additional memory.",
    price: 400,
    image: "/products/ram-ddr3-4g.jpg",
    category: "Memory",
    categorySlug: "memory",
    rating: 4.6,
    reviewCount: 38,
    inStock: true,
    condition: "preloved",
    specs: {
      Type: "DDR3",
      Capacity: "4GB",
      Speed: "1600MHz",
      "Form Factor": "DIMM (Desktop)",
    },
    featured: true,
  },
  {
    id: "ddr3-2g",
    slug: "ddr3-2gb-ram",
    name: "DDR3 2GB RAM",
    description: "2GB DDR3 RAM module. Budget-friendly memory upgrade.",
    price: 200,
    image: "/products/ram-ddr3-2g.jpg",
    category: "Memory",
    categorySlug: "memory",
    rating: 4.4,
    reviewCount: 29,
    inStock: true,
    condition: "preloved",
    specs: {
      Type: "DDR3",
      Capacity: "2GB",
      Speed: "1333MHz",
      "Form Factor": "DIMM (Desktop)",
    },
  },
  {
    id: "ddr3-1g",
    slug: "ddr3-1gb-ram",
    name: "DDR3 1GB RAM",
    description: "1GB DDR3 RAM module. Basic memory addition for older systems.",
    price: 100,
    image: "/products/ram-ddr3-1g.jpg",
    category: "Memory",
    categorySlug: "memory",
    rating: 4.3,
    reviewCount: 15,
    inStock: true,
    condition: "preloved",
  },
  {
    id: "ddr2-2g",
    slug: "ddr2-2gb-ram",
    name: "DDR2 2GB RAM",
    description:
      "2GB DDR2 RAM module. Compatible with legacy systems and older motherboards.",
    price: 200,
    image: "/products/ram-ddr2-2g.jpg",
    category: "Memory",
    categorySlug: "memory",
    rating: 4.2,
    reviewCount: 12,
    inStock: true,
    condition: "preloved",
  },
  {
    id: "ddr2-1g",
    slug: "ddr2-1gb-ram",
    name: "DDR2 1GB RAM",
    description: "1GB DDR2 RAM module for legacy system upgrades.",
    price: 100,
    image: "/products/ram-ddr2-1g.jpg",
    category: "Memory",
    categorySlug: "memory",
    rating: 4.1,
    reviewCount: 10,
    inStock: true,
    condition: "preloved",
  },

  // STORAGE
  {
    id: "2tb-hard-drive",
    slug: "2tb-hard-drive",
    name: "2TB Hard Drive",
    description:
      "Massive 2TB storage capacity. Store all your files, photos, videos, and games.",
    longDescription:
      "Never run out of storage again with this 2TB hard drive. Perfect for archiving documents, storing media libraries, or expanding your PC's capacity. Fully tested with health check before shipping.",
    price: 1000,
    originalPrice: 1400,
    image: "/products/hdd-2tb.jpg",
    category: "Storage",
    categorySlug: "storage",
    rating: 4.7,
    reviewCount: 35,
    inStock: true,
    condition: "preloved",
    specs: {
      Capacity: "2TB",
      Type: "HDD (3.5\")",
      Interface: "SATA III",
      Speed: "7200 RPM",
    },
    featured: true,
    dealOfDay: true,
  },

  // ACCESSORIES & COMPONENTS
  {
    id: "16gb-usb",
    slug: "16gb-usb-drive",
    name: "16GB USB Flash Drive",
    description:
      "Handy 16GB USB flash drive for quick file transfers and portable storage.",
    price: 150,
    image: "/products/usb-16gb.jpg",
    category: "Accessories",
    categorySlug: "accessories",
    rating: 4.5,
    reviewCount: 45,
    inStock: true,
    condition: "new",
    specs: {
      Capacity: "16GB",
      Interface: "USB 2.0",
      Condition: "Brand New",
    },
  },
  {
    id: "500w-power-supply",
    slug: "500w-power-supply",
    name: "500W Power Supply (New)",
    description:
      "Brand new 500W ATX power supply. Reliable power for your desktop PC build or replacement.",
    price: 250,
    image: "/products/psu-500w.jpg",
    category: "Components",
    categorySlug: "components",
    rating: 4.5,
    reviewCount: 19,
    inStock: true,
    condition: "new",
    specs: {
      Wattage: "500W",
      Type: "ATX",
      Certification: "Standard",
      Condition: "Brand New",
    },
    newArrival: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.newArrival);
}

export function getDealsOfDay(): Product[] {
  return products.filter((p) => p.dealOfDay);
}

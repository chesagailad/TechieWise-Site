import { Category } from "@/lib/types";

export const categories: Category[] = [
  {
    name: "Desktops",
    slug: "desktops",
    description: "Complete desktop PCs and tower systems for home and office",
    icon: "Monitor",
    image: "/categories/desktops.jpg",
    productCount: 4,
  },
  {
    name: "Monitors",
    slug: "monitors",
    description: "New and preloved monitors in various sizes",
    icon: "MonitorSmartphone",
    image: "/categories/monitors.jpg",
    productCount: 4,
  },
  {
    name: "Memory",
    slug: "memory",
    description: "DDR2 and DDR3 RAM modules for upgrades",
    icon: "Cpu",
    image: "/categories/memory.jpg",
    productCount: 5,
  },
  {
    name: "Storage",
    slug: "storage",
    description: "Hard drives and storage solutions",
    icon: "HardDrive",
    image: "/categories/storage.jpg",
    productCount: 1,
  },
  {
    name: "Components",
    slug: "components",
    description: "Power supplies, cables, and internal components",
    icon: "CircuitBoard",
    image: "/categories/components.jpg",
    productCount: 1,
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "USB drives, peripherals, and everyday tech accessories",
    icon: "Usb",
    image: "/categories/accessories.jpg",
    productCount: 1,
  },
];

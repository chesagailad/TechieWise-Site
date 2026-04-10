import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import * as PrismaGenerated from "../src/generated/prisma/client.js";
import crypto from "node:crypto";

const url = new URL(process.env.DATABASE_URL || "mysql://root:@localhost:3306/techiewise");

const adapter = new PrismaMariaDb({
  host: url.hostname,
  port: parseInt(url.port || "3306"),
  user: url.username,
  password: url.password,
  database: url.pathname.slice(1),
});

const prisma = new PrismaGenerated.PrismaClient({ adapter });

const secret = process.env.ADMIN_SESSION_SECRET || "techiewise-admin-secret-change-me";
function hashPw(pw: string) {
  return crypto.createHash("sha256").update(pw + secret).digest("hex");
}

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.adminUser.deleteMany();

  await prisma.adminUser.create({
    data: { email: "admin@techiewise.co.za", password: hashPw("admin123"), name: "Admin" },
  });

  const desktops = await prisma.category.create({ data: { name: "Desktops", slug: "desktops", description: "Complete desktop PCs and tower systems for home and office", icon: "Monitor" } });
  const monitors = await prisma.category.create({ data: { name: "Monitors", slug: "monitors", description: "New and preloved monitors in various sizes", icon: "MonitorSmartphone" } });
  const memory = await prisma.category.create({ data: { name: "Memory", slug: "memory", description: "DDR2 and DDR3 RAM modules for upgrades", icon: "Cpu" } });
  const storage = await prisma.category.create({ data: { name: "Storage", slug: "storage", description: "Hard drives and storage solutions", icon: "HardDrive" } });
  const components = await prisma.category.create({ data: { name: "Components", slug: "components", description: "Power supplies, cables, and internal components", icon: "CircuitBoard" } });
  const accessories = await prisma.category.create({ data: { name: "Accessories", slug: "accessories", description: "USB drives, peripherals, and everyday tech accessories", icon: "Usb" } });

  const productsData = [
    { slug: "desktop-full-set", name: "Complete Desktop Set", description: "Full desktop setup including tower, monitor, keyboard, and mouse.", longDescription: "Get everything you need to start computing in one affordable package.", price: 950, image: "/products/desktop-full-set.jpg", categoryId: desktops.id, rating: 4.5, reviewCount: 24, condition: "preloved", specs: JSON.stringify({ "Form Factor": "Tower + Monitor Bundle", Includes: "Tower, Monitor, Keyboard, Mouse", Warranty: "30-day warranty" }), featured: true },
    { slug: "core-i7-desktop", name: "Core i7 Desktop PC", description: "Powerful Intel Core i7 desktop for demanding tasks.", longDescription: "Step up to serious performance with this Intel Core i7 desktop PC.", price: 4000, originalPrice: 5500, image: "/products/core-i7.jpg", categoryId: desktops.id, rating: 4.8, reviewCount: 31, condition: "refurbished", specs: JSON.stringify({ Processor: "Intel Core i7", RAM: "8GB DDR3", Storage: "500GB HDD", OS: "Windows 10 Pro" }), featured: true, dealOfDay: true },
    { slug: "core-i5-desktop", name: "Core i5 Desktop PC", description: "Reliable Intel Core i5 desktop. Excellent performance and value.", price: 3300, originalPrice: 4200, image: "/products/core-i5.jpg", categoryId: desktops.id, rating: 4.6, reviewCount: 42, condition: "refurbished", specs: JSON.stringify({ Processor: "Intel Core i5", RAM: "4GB DDR3", Storage: "500GB HDD", OS: "Windows 10 Pro" }), featured: true },
    { slug: "core-i3-desktop", name: "Core i3 Desktop PC", description: "Affordable Intel Core i3 desktop. Perfect for basic computing.", price: 3000, originalPrice: 3800, image: "/products/core-i3.jpg", categoryId: desktops.id, rating: 4.4, reviewCount: 56, condition: "refurbished", specs: JSON.stringify({ Processor: "Intel Core i3", RAM: "4GB DDR3", Storage: "320GB HDD", OS: "Windows 10" }) },
    { slug: "new-22-inch-monitor", name: '22" LED Monitor (New)', description: "Brand new 22-inch LED monitor with crisp visuals.", price: 1450, image: "/products/monitor-22-new.jpg", categoryId: monitors.id, rating: 4.7, reviewCount: 18, condition: "new", specs: JSON.stringify({ Size: '22"', Type: "LED", Resolution: "1920 x 1080" }), newArrival: true },
    { slug: "new-19-inch-monitor", name: '19" LED Monitor (New)', description: "Brand new 19-inch LED monitor.", price: 1000, image: "/products/monitor-19-new.jpg", categoryId: monitors.id, rating: 4.5, reviewCount: 22, condition: "new", newArrival: true },
    { slug: "22-inch-second-hand-monitor", name: '22" Monitor (Preloved)', description: "Quality preloved 22-inch monitor.", price: 1100, originalPrice: 1450, image: "/products/monitor-22-used.jpg", categoryId: monitors.id, rating: 4.3, reviewCount: 15, condition: "preloved" },
    { slug: "20-inch-monitor", name: '20" Monitor (Preloved)', description: "Affordable 20-inch preloved monitor.", price: 750, originalPrice: 1000, image: "/products/monitor-20-used.jpg", categoryId: monitors.id, rating: 4.2, reviewCount: 20, condition: "preloved" },
    { slug: "ddr3-4gb-ram", name: "DDR3 4GB RAM", description: "4GB DDR3 RAM module.", price: 400, image: "/products/ram-ddr3-4g.jpg", categoryId: memory.id, rating: 4.6, reviewCount: 38, condition: "preloved", specs: JSON.stringify({ Type: "DDR3", Capacity: "4GB", Speed: "1600MHz" }), featured: true },
    { slug: "ddr3-2gb-ram", name: "DDR3 2GB RAM", description: "2GB DDR3 RAM module.", price: 200, image: "/products/ram-ddr3-2g.jpg", categoryId: memory.id, rating: 4.4, reviewCount: 29, condition: "preloved" },
    { slug: "ddr3-1gb-ram", name: "DDR3 1GB RAM", description: "1GB DDR3 RAM module.", price: 100, image: "/products/ram-ddr3-1g.jpg", categoryId: memory.id, rating: 4.3, reviewCount: 15, condition: "preloved" },
    { slug: "ddr2-2gb-ram", name: "DDR2 2GB RAM", description: "2GB DDR2 RAM module.", price: 200, image: "/products/ram-ddr2-2g.jpg", categoryId: memory.id, rating: 4.2, reviewCount: 12, condition: "preloved" },
    { slug: "ddr2-1gb-ram", name: "DDR2 1GB RAM", description: "1GB DDR2 RAM module.", price: 100, image: "/products/ram-ddr2-1g.jpg", categoryId: memory.id, rating: 4.1, reviewCount: 10, condition: "preloved" },
    { slug: "2tb-hard-drive", name: "2TB Hard Drive", description: "Massive 2TB storage.", longDescription: "Never run out of storage again.", price: 1000, originalPrice: 1400, image: "/products/hdd-2tb.jpg", categoryId: storage.id, rating: 4.7, reviewCount: 35, condition: "preloved", specs: JSON.stringify({ Capacity: "2TB", Type: "HDD", Interface: "SATA III" }), featured: true, dealOfDay: true },
    { slug: "16gb-usb-drive", name: "16GB USB Flash Drive", description: "Handy 16GB USB flash drive.", price: 150, image: "/products/usb-16gb.jpg", categoryId: accessories.id, rating: 4.5, reviewCount: 45, condition: "new" },
    { slug: "500w-power-supply", name: "500W Power Supply (New)", description: "Brand new 500W ATX power supply.", price: 250, image: "/products/psu-500w.jpg", categoryId: components.id, rating: 4.5, reviewCount: 19, condition: "new", newArrival: true },
  ];

  for (const p of productsData) {
    await prisma.product.create({ data: p });
  }

  console.log("✓ Seed completed!");
  console.log("  Admin login: admin@techiewise.co.za / admin123");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());

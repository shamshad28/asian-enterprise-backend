import bcrypt from 'bcryptjs';
import Product from './models/Product.js';
import TeamMember from './models/TeamMember.js';
import Admin from './models/Admin.js';

export const SEED_PRODUCTS = [
  {
    name: 'Ambuja Cement OPC 43',
    slug: 'ambuja-cement-opc-43',
    category: 'Cement',
    brand: 'Ambuja',
    grade: 'OPC 43',
    unit: 'bag',
    description:
      'High-strength Ordinary Portland Cement (43 Grade) suitable for plastering, brickwork, flooring, and general RCC construction. Fresh stock available for shop pickup and site delivery.',
    image: '/images/hero-cement.jpg',
    image: '/images/products/ambuja-opc43.webp',
    inStock: true,
    featured: true,
  },
  {
    name: 'Ambuja Cement OPC 53',
    slug: 'ambuja-cement-opc-53',
    category: 'Cement',
    brand: 'Ambuja',
    grade: 'OPC 53',
    unit: 'bag',
    description:
      'Heavy-duty 53 Grade OPC cement engineered for structural columns, beams, slabs, and high-strength concrete mixes.',
    image: '/images/hero-cement.jpg',
    inStock: true,
    featured: false,
  },
  {
    name: 'Ambuja Plus / PPC Cement',
    slug: 'ambuja-cement-ppc',
    category: 'Cement',
    brand: 'Ambuja',
    grade: 'PPC',
    unit: 'bag',
    description:
      'Portland Pozzolana Cement with high workability, reduced cracking, and superior long-term durability against coastal humidity in Nallasopara and Vasai-Virar.',
    image: '/images/products/ambuja-plus.jpg',
    inStock: true,
    featured: true,
  },
  {
    name: 'UltraTech Cement OPC 53',
    slug: 'ultratech-cement-opc-53',
    category: 'Cement',
    brand: 'UltraTech',
    grade: 'OPC 53',
    unit: 'bag',
    description:
      'Trusted 53 Grade OPC cement for fast setting and strong RCC slabs, foundations, and commercial building structures.',
    image: '/images/products/ultratech-cement.webp',
    inStock: true,
    featured: true,
  },
  {
    name: 'UltraTech Cement OPC 43',
    slug: 'ultratech-cement-opc-43',
    category: 'Cement',
    brand: 'UltraTech',
    grade: 'OPC 43',
    unit: 'bag',
    description:
      'Consistent 43 Grade OPC cement ideal for masonry, mortar, plastering, and residential construction work.',
    image: '/images/products/ultratech-cement.webp',
    inStock: true,
    featured: false,
  },
  {
    name: 'UltraTech Weather Plus / PPC',
    slug: 'ultratech-cement-ppc',
    category: 'Cement',
    brand: 'UltraTech',
    grade: 'PPC',
    unit: 'bag',
    description:
      'Blended PPC cement designed for damp-resistant walls, foundations, and smooth plaster finishes.',
    image: '/images/products/ultratech-cement.webp',
    inStock: true,
    featured: false,
  },
  {
    name: 'ACC Cement OPC 53',
    slug: 'acc-cement-opc-53',
    category: 'Cement',
    brand: 'ACC',
    grade: 'OPC 53',
    unit: 'bag',
    description:
      'High-early-strength ACC 53 Grade OPC cement suited for heavy RCC slabs, beams, and precast concrete work.',
    image: '/images/products/acc-cement.webp',
    inStock: true,
    featured: true,
  },
  {
    name: 'ACC Cement OPC 43',
    slug: 'acc-cement-opc-43',
    category: 'Cement',
    brand: 'ACC',
    grade: 'OPC 43',
    unit: 'bag',
    description:
      'Reliable ACC 43 Grade OPC cement for brick masonry, internal/external plastering, and general repair work.',
    image: '/images/products/acc-cement.webp',
    inStock: true,
    featured: false,
  },
  {
    name: 'ACC Suraksha / PPC Cement',
    slug: 'acc-cement-ppc',
    category: 'Cement',
    brand: 'ACC',
    grade: 'PPC',
    unit: 'bag',
    description:
      'Fine-particle PPC cement offering dense concrete packing, smooth finish, and long-lasting structural protection.',
    image: '/images/products/acc-cement.webp',
    inStock: true,
    featured: false,
  },
  {
    name: 'Natural River Sand',
    slug: 'natural-river-sand',
    category: 'Sand',
    brand: 'Asian Enterprises',
    grade: 'Washed / Fine & Coarse',
    unit: 'brass',
    description:
      'Clean, natural river sand with balanced grain grading for RCC concreting, brickwork, and smooth wall plastering. Honest brass measurement guaranteed.',
    image: '/images/products/river-sand.jpg',
    inStock: true,
    featured: true,
  },
  {
    name: 'Gujarat Sand',
    slug: 'gujarat-sand',
    category: 'Sand',
    brand: 'Asian Enterprises',
    grade: 'Silica-Rich / Fine',
    unit: 'brass',
    description:
      'Low-silt, consistent Gujarat sand widely preferred by masons and contractors for plastering, tiling, and durable concrete mixes.',
    image: '/images/products/gujarat-sand.jpg',
    inStock: true,
    featured: true,
  },
  {
    name: 'Crushed Stone Aggregate (10mm / 20mm Grit)',
    slug: 'crushed-stone-aggregate-grit',
    category: 'Aggregate',
    brand: 'Asian Enterprises',
    grade: '10mm & 20mm Kapchi',
    unit: 'brass',
    description:
      'Hard black basalt crushed aggregate (kapchi/grit) in 10mm and 20mm sizes for RCC slabs, columns, and road base work.',
    image: '/images/products/aggregate-grit.jpg',
    inStock: true,
    featured: false,
  },
  {
    name: 'Red Clay Bricks & AAC Blocks',
    slug: 'red-bricks-aac-blocks',
    category: 'Bricks',
    brand: 'Asian Enterprises',
    grade: 'First Class Kiln / AAC',
    unit: 'piece',
    description:
      'Well-burnt solid red bricks and lightweight AAC blocks supplied directly to your site in full or partial loads.',
    image: '/images/products/bricks-blocks.jpg',
    inStock: true,
    featured: false,
  },
  {
    name: 'Fe-500D / Fe-550D TMT Steel Bars',
    slug: 'tmt-steel-bars-fe500d',
    category: 'Steel',
    brand: 'Asian Enterprises',
    grade: 'Fe-500D (8mm - 25mm)',
    unit: 'ton',
    description:
      'High-ductility TMT reinforcement steel bars (sariya) in standard diameters from 8mm to 25mm, supplied by exact weighbridge weight.',
    image: '/images/products/tmt-steel.jpg',
    inStock: true,
    featured: false,
  },
  {
    name: 'MS Structural Steel I-Beams',
    slug: 'ms-structural-steel-i-beams',
    category: 'Steel',
    brand: 'Asian Enterprises',
    grade: 'ISMB / Heavy Structural',
    unit: 'ton',
    description:
      'Mild steel structural I-beams and girders for industrial sheds, columns, mezzanine floors, and heavy framing, supplied by exact weighbridge weight.',
    image: '/images/products/steel-beams.jpg',
    inStock: true,
    featured: false,
  },
  {
    name: 'Charminar Fibre Cement Roofing Sheets',
    slug: 'charminar-fibre-cement-roofing-sheets',
    category: 'Other',
    brand: 'Charminar',
    grade: '6mm Corrugated (IS 459)',
    unit: 'piece',
    description:
      'Durable 6mm corrugated fibre cement roofing sheets (patra) for sheds, godowns, workshops, and residential roofing.',
    image: '/images/products/cement-sheets.webp',
    inStock: true,
    featured: false,
  },
  {
    name: 'Kota Stone & Flooring Slabs',
    slug: 'kota-stone-flooring-slabs',
    category: 'Other',
    brand: 'Asian Enterprises',
    grade: 'Natural Stone / Slabs',
    unit: 'piece',
    description:
      'Durable natural Kota stone, Shahabad slabs, and granite flooring pieces for kitchens, staircases, passages, and commercial flooring.',
    image: '/images/products/kota-stone.webp',
    inStock: true,
    featured: false,
  },
];

export const SEED_TEAM = [
  {
    name: 'Ayub Khan',
    role: 'Owner / Sales',
    phone: '9892182374',
    photo: '/images/ayub-khan.jpg',
    order: 1,
  },
  {
    name: 'Imran Khan',
    role: 'Partner / Site Supply',
    phone: '9867212124',
    photo: '/images/imran-khan.jpg',
    order: 2,
  },
];

/**
 * Seeds products, team members, and the default admin user idempotently.
 */
export async function runSeed({ silent = false } = {}) {
  const log = (...args) => {
    if (!silent) console.log(...args);
  };

  for (const item of SEED_PRODUCTS) {
    await Product.findOneAndUpdate({ slug: item.slug }, item, {
      upsert: true,
      new: true,
      runValidators: true,
    });
  }
  log(`Seeded ${SEED_PRODUCTS.length} products.`);

  for (const member of SEED_TEAM) {
    await TeamMember.findOneAndUpdate({ phone: member.phone }, member, {
      upsert: true,
      new: true,
      runValidators: true,
    });
  }
  log(`Seeded ${SEED_TEAM.length} team members.`);

  const adminEmail = (process.env.ADMIN_EMAIL || 'asianenterprises212@yahoo.com').toLowerCase().trim();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@Asian2026';
  const existingAdmin = await Admin.findOne({ email: adminEmail });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await Admin.create({ email: adminEmail, passwordHash });
    log(`Created admin user: ${adminEmail}`);
  } else {
    log(`Admin user already exists: ${adminEmail}`);
  }
}

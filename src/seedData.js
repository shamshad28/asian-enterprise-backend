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
    image: '/images/products/ambuja-opc43.webp',
    inStock: true,
    featured: true,
    sortOrder: 1,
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
    sortOrder: 2,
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
    sortOrder: 3,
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
    sortOrder: 4,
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
    sortOrder: 5,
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
    sortOrder: 6,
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
    sortOrder: 7,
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
    sortOrder: 8,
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
    sortOrder: 9,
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
    sortOrder: 10,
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
    sortOrder: 11,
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
    sortOrder: 12,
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

const DEPRECATED_SEED_SLUGS = [
  'ambuja-cement-opc-53',
  'ultratech-cement-opc-43',
  'ultratech-cement-ppc',
  'acc-cement-opc-43',
  'acc-cement-ppc',
];

/**
 * Seeds products, team members, and the default admin user idempotently.
 */
export async function runSeed({ silent = false } = {}) {
  const log = (...args) => {
    if (!silent) console.log(...args);
  };

  await Product.deleteMany({ slug: { $in: DEPRECATED_SEED_SLUGS } });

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

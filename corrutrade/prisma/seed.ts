import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';
import { SELLERS, LISTINGS, ORDERS, RFQS } from '../src/lib/data';

// Seed uses the direct (non-pooled) connection — many sequential writes.
const connectionString = process.env.DIRECT_URL ?? process.env.DATABASE_URL;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Clearing existing data…');
  // Delete in reverse dependency order.
  await prisma.rFQMessage.deleteMany();
  await prisma.rFQ.deleteMany();
  await prisma.order.deleteMany();
  await prisma.savedListing.deleteMany();
  await prisma.listing.deleteMany();
  await prisma.seller.deleteMany();

  console.log('Seeding sellers…');
  for (const s of Object.values(SELLERS)) {
    await prisma.seller.create({
      data: {
        id: s.id,
        name: s.name,
        loc: s.loc,
        rating: s.rating,
        deals: s.deals,
        verified: s.verified,
        since: s.since,
        kraft: s.kraft,
      },
    });
  }

  console.log('Seeding listings…');
  for (const l of LISTINGS) {
    await prisma.listing.create({
      data: {
        id: l.id,
        title: l.title,
        cond: l.cond,
        flute: l.flute,
        wall: l.wall,
        ect: l.ect,
        burst: l.burst,
        dimL: l.dimL,
        dimW: l.dimW,
        dimH: l.dimH,
        gsm: l.gsm,
        printed: l.printed,
        printDesc: l.printDesc,
        qty: l.qty,
        unit: l.unit,
        pallets: l.pallets,
        moq: l.moq,
        price: l.price,
        priceType: l.priceType,
        city: l.city,
        state: l.state,
        posted: l.posted,
        featured: l.featured,
        color: l.color,
        notes: l.notes,
        sellerId: l.seller,
      },
    });
  }

  console.log('Seeding orders…');
  for (const o of ORDERS) {
    await prisma.order.create({
      data: {
        id: o.id,
        title: o.title,
        buyerName: o.buyer,
        qty: o.qty,
        unit: o.unit,
        total: o.total,
        status: o.status,
        date: o.date,
        eta: o.eta,
        freight: o.freight,
        track: o.track,
        listingId: o.listing,
        sellerId: o.seller,
      },
    });
  }

  console.log('Seeding RFQs…');
  for (const r of RFQS) {
    await prisma.rFQ.create({
      data: {
        id: r.id,
        title: r.title,
        buyerName: r.buyer,
        qty: r.qty,
        unit: r.unit,
        status: r.status,
        asked: r.asked,
        offered: r.offered,
        counter: r.counter,
        freightAsk: r.freightAsk,
        listingId: r.listing,
        sellerId: r.seller,
        messages: {
          create: r.thread.map((m) => ({
            who: m.who,
            name: m.name,
            msg: m.msg,
            t: m.t,
          })),
        },
      },
    });
  }

  const counts = {
    sellers: await prisma.seller.count(),
    listings: await prisma.listing.count(),
    orders: await prisma.order.count(),
    rfqs: await prisma.rFQ.count(),
    messages: await prisma.rFQMessage.count(),
  };
  console.log('Seed complete:', counts);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

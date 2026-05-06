require('dotenv').config();
const bcrypt = require('bcryptjs');
const prisma = require('./lib/prisma');

async function main() {
  console.log('Seeding database...');

  // Admin user
  const adminPass = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@abms.com' },
    update: {},
    create: { name: 'Admin User', email: 'admin@abms.com', password: adminPass, role: 'ADMIN' },
  });

  // Demo client
  const clientPass = await bcrypt.hash('client123', 12);
  const client = await prisma.user.upsert({
    where: { email: 'demo@abms.com' },
    update: {},
    create: { name: 'Demo Client', email: 'demo@abms.com', password: clientPass, phone: '+233 20 000 0000' },
  });

  // Services
  const services = await Promise.all([
    prisma.service.upsert({
      where: { id: 1 },
      update: {},
      create: { name: 'General Consultation', description: 'A comprehensive consultation with our specialist to assess your needs and provide expert advice.', duration: 30, price: 50, category: 'Consultation' },
    }),
    prisma.service.upsert({
      where: { id: 2 },
      update: {},
      create: { name: 'Hair Styling', description: 'Professional hair styling service tailored to your preferences including cut, wash, and style.', duration: 60, price: 80, category: 'Beauty' },
    }),
    prisma.service.upsert({
      where: { id: 3 },
      update: {},
      create: { name: 'Dental Checkup', description: 'Routine dental examination including cleaning, X-rays, and professional advice on oral health.', duration: 45, price: 120, category: 'Health' },
    }),
    prisma.service.upsert({
      where: { id: 4 },
      update: {},
      create: { name: 'Business Advisory', description: 'One-on-one business strategy session with our experienced advisors to help grow your business.', duration: 60, price: 150, category: 'Consulting' },
    }),
    prisma.service.upsert({
      where: { id: 5 },
      update: {},
      create: { name: 'Physiotherapy Session', description: 'Targeted physiotherapy treatment by certified professionals to help with recovery and mobility.', duration: 45, price: 100, category: 'Health' },
    }),
    prisma.service.upsert({
      where: { id: 6 },
      update: {},
      create: { name: 'Spa & Massage', description: 'Relaxing full-body massage and spa treatment designed to rejuvenate your body and mind.', duration: 90, price: 200, category: 'Beauty' },
    }),
  ]);

  // Generate slots for the next 7 days
  const today = new Date();
  const timeSlotPairs = [
    { start: '09:00', end: '09:30' },
    { start: '09:30', end: '10:00' },
    { start: '10:00', end: '10:30' },
    { start: '10:30', end: '11:00' },
    { start: '11:00', end: '11:30' },
    { start: '14:00', end: '14:30' },
    { start: '14:30', end: '15:00' },
    { start: '15:00', end: '15:30' },
    { start: '15:30', end: '16:00' },
    { start: '16:00', end: '16:30' },
  ];

  for (const service of services) {
    for (let d = 1; d <= 7; d++) {
      const date = new Date(today);
      date.setDate(today.getDate() + d);
      date.setUTCHours(0, 0, 0, 0);

      for (const time of timeSlotPairs) {
        const existing = await prisma.timeSlot.findFirst({
          where: { serviceId: service.id, date, startTime: time.start },
        });
        if (!existing) {
          await prisma.timeSlot.create({
            data: { serviceId: service.id, date, startTime: time.start, endTime: time.end },
          });
        }
      }
    }
  }

  console.log('✅ Seed complete!');
  console.log('   Admin: admin@abms.com / admin123');
  console.log('   Client: demo@abms.com / client123');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

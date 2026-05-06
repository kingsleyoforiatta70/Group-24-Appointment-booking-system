const prisma = require('../lib/prisma');

const getServices = async (req, res) => {
  try {
    const { category } = req.query;
    const services = await prisma.service.findMany({
      where: { isActive: true, ...(category ? { category } : {}) },
      orderBy: { name: 'asc' },
    });
    res.json({ services });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getService = async (req, res) => {
  try {
    const service = await prisma.service.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json({ service });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getServiceSlots = async (req, res) => {
  try {
    const { date } = req.query;
    const serviceId = Number(req.params.id);

    const where = {
      serviceId,
      isAvailable: true,
      ...(date
        ? {
            date: {
              gte: new Date(date + 'T00:00:00.000Z'),
              lte: new Date(date + 'T23:59:59.999Z'),
            },
          }
        : {
            date: { gte: new Date() },
          }),
    };

    const slots = await prisma.timeSlot.findMany({
      where,
      orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
      take: 50,
    });
    res.json({ slots });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getServices, getService, getServiceSlots };

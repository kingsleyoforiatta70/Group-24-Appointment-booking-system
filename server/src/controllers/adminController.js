const prisma = require('../lib/prisma');

const getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalAppointments, confirmedAppointments, cancelledAppointments, totalServices, recentAppointments] =
      await Promise.all([
        prisma.user.count({ where: { role: 'CLIENT' } }),
        prisma.appointment.count(),
        prisma.appointment.count({ where: { status: 'CONFIRMED' } }),
        prisma.appointment.count({ where: { status: 'CANCELLED' } }),
        prisma.service.count({ where: { isActive: true } }),
        prisma.appointment.findMany({
          take: 5,
          orderBy: { createdAt: 'desc' },
          include: { user: { select: { name: true, email: true } }, service: true, slot: true },
        }),
      ]);

    const completedAppointments = await prisma.appointment.count({ where: { status: 'COMPLETED' } });

    res.json({
      stats: {
        totalUsers,
        totalAppointments,
        confirmedAppointments,
        cancelledAppointments,
        completedAppointments,
        totalServices,
      },
      recentAppointments,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAllAppointments = async (req, res) => {
  try {
    const { status, date } = req.query;
    const where = {};
    if (status) where.status = status;
    if (date) {
      where.slot = {
        date: {
          gte: new Date(date + 'T00:00:00.000Z'),
          lte: new Date(date + 'T23:59:59.999Z'),
        },
      };
    }

    const appointments = await prisma.appointment.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
        service: true,
        slot: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ appointments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const id = Number(req.params.id);
    const appointment = await prisma.appointment.update({
      where: { id },
      data: { status },
      include: { user: { select: { name: true, email: true } }, service: true, slot: true },
    });
    res.json({ appointment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      where: { role: 'CLIENT' },
      select: {
        id: true, name: true, email: true, phone: true, createdAt: true,
        _count: { select: { appointments: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createService = async (req, res) => {
  try {
    const { name, description, duration, price, category } = req.body;
    const service = await prisma.service.create({
      data: { name, description, duration: Number(duration), price: Number(price), category },
    });
    res.status(201).json({ service });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateService = async (req, res) => {
  try {
    const { name, description, duration, price, category, isActive } = req.body;
    const service = await prisma.service.update({
      where: { id: Number(req.params.id) },
      data: {
        ...(name !== undefined && { name }),
        ...(description !== undefined && { description }),
        ...(duration !== undefined && { duration: Number(duration) }),
        ...(price !== undefined && { price: Number(price) }),
        ...(category !== undefined && { category }),
        ...(isActive !== undefined && { isActive }),
      },
    });
    res.json({ service });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteService = async (req, res) => {
  try {
    await prisma.service.update({
      where: { id: Number(req.params.id) },
      data: { isActive: false },
    });
    res.json({ message: 'Service deactivated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createSlots = async (req, res) => {
  try {
    const serviceId = Number(req.params.id);
    const { dates, times } = req.body;
    // dates: ['2024-07-01', ...], times: [{start:'09:00', end:'09:30'}, ...]

    const slotsData = [];
    for (const date of dates) {
      for (const time of times) {
        slotsData.push({
          serviceId,
          date: new Date(date + 'T00:00:00.000Z'),
          startTime: time.start,
          endTime: time.end,
          isAvailable: true,
        });
      }
    }

    const result = await prisma.timeSlot.createMany({ data: slotsData });
    res.status(201).json({ created: result.count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getDashboardStats,
  getAllAppointments,
  updateAppointmentStatus,
  getAllUsers,
  createService,
  updateService,
  deleteService,
  createSlots,
};

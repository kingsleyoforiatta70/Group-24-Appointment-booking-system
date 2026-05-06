const prisma = require('../lib/prisma');

const bookAppointment = async (req, res) => {
  try {
    const { serviceId, slotId, notes } = req.body;
    if (!serviceId || !slotId)
      return res.status(400).json({ message: 'serviceId and slotId are required' });

    const slot = await prisma.timeSlot.findUnique({ where: { id: slotId } });
    if (!slot || !slot.isAvailable)
      return res.status(400).json({ message: 'Slot is not available' });

    const [appointment] = await prisma.$transaction([
      prisma.appointment.create({
        data: {
          userId: req.user.id,
          serviceId: Number(serviceId),
          slotId,
          notes,
          status: 'CONFIRMED',
        },
        include: { service: true, slot: true },
      }),
      prisma.timeSlot.update({ where: { id: slotId }, data: { isAvailable: false } }),
    ]);

    res.status(201).json({ appointment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getMyAppointments = async (req, res) => {
  try {
    const appointments = await prisma.appointment.findMany({
      where: { userId: req.user.id },
      include: { service: true, slot: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ appointments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const cancelAppointment = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const appt = await prisma.appointment.findUnique({ where: { id } });
    if (!appt) return res.status(404).json({ message: 'Appointment not found' });
    if (appt.userId !== req.user.id)
      return res.status(403).json({ message: 'Not authorized' });
    if (appt.status === 'CANCELLED')
      return res.status(400).json({ message: 'Already cancelled' });

    await prisma.$transaction([
      prisma.appointment.update({ where: { id }, data: { status: 'CANCELLED' } }),
      prisma.timeSlot.update({ where: { id: appt.slotId }, data: { isAvailable: true } }),
    ]);

    res.json({ message: 'Appointment cancelled' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const rescheduleAppointment = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { newSlotId } = req.body;

    const appt = await prisma.appointment.findUnique({ where: { id } });
    if (!appt) return res.status(404).json({ message: 'Appointment not found' });
    if (appt.userId !== req.user.id) return res.status(403).json({ message: 'Not authorized' });
    if (appt.status === 'CANCELLED') return res.status(400).json({ message: 'Cannot reschedule a cancelled appointment' });

    const newSlot = await prisma.timeSlot.findUnique({ where: { id: newSlotId } });
    if (!newSlot || !newSlot.isAvailable)
      return res.status(400).json({ message: 'New slot is not available' });

    const [updated] = await prisma.$transaction([
      prisma.appointment.update({
        where: { id },
        data: { slotId: newSlotId },
        include: { service: true, slot: true },
      }),
      prisma.timeSlot.update({ where: { id: appt.slotId }, data: { isAvailable: true } }),
      prisma.timeSlot.update({ where: { id: newSlotId }, data: { isAvailable: false } }),
    ]);

    res.json({ appointment: updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { bookAppointment, getMyAppointments, cancelAppointment, rescheduleAppointment };

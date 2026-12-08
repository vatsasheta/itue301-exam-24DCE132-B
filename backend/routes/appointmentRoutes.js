const express = require('express');
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const appointmentEvents = require('../events/appointmentEvents');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateAppointment = require('../middleware/validateAppointment');

const router = express.Router();

const NEXT_STATUS = {
  booked: 'checked-in',
  'checked-in': 'in-consultation',
  'in-consultation': 'completed',
};

function generateAppointmentNo() {
  const randomDigits = Math.floor(100 + Math.random() * 900);
  return `MS-${Date.now()}-${randomDigits}`;
}

router.post(
  '/',
  authGuard,
  authorize('patient'),
  validateAppointment,
  async (req, res, next) => {
    try {
      const { doctorId, timeSlot, visitType } = req.body;
      const date = req.normalizedDate;

      const doctor = await Doctor.findById(doctorId);
      if (!doctor || !doctor.isAvailable) {
        return res.status(400).json({
          success: false,
          message: 'Doctor not found or currently unavailable',
        });
      }

      const existingClash = await Appointment.findOne({
        doctorId,
        date,
        timeSlot,
        status: { $ne: 'cancelled' },
      });

      if (existingClash) {
        return res.status(409).json({
          success: false,
          message: 'This time slot is already booked for the selected doctor',
        });
      }

      const effectiveVisitType = visitType || 'in-person';
      const fee =
        effectiveVisitType === 'video'
          ? Math.round(doctor.consultationFee * 0.8)
          : doctor.consultationFee;

      const appointment = await Appointment.create({
        appointmentNo: generateAppointmentNo(),
        patientId: req.user.id,
        doctorId: doctor._id,
        date,
        timeSlot,
        visitType: effectiveVisitType,
        fee,
        status: 'booked',
      });

      await appointment.populate('doctorId', 'name specialization');

      appointmentEvents.emit('appointment-booked', {
        appointmentNo: appointment.appointmentNo,
        doctorName: doctor.name,
        date: appointment.date,
        timeSlot: appointment.timeSlot,
      });

      return res.status(201).json({
        success: true,
        appointment,
      });
    } catch (error) {
      return next(error);
    }
  }
);

router.get('/my', authGuard, authorize('patient'), async (req, res, next) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user.id })
      .sort({ date: -1, createdAt: -1 })
      .populate('doctorId', 'name specialization');

    return res.status(200).json({
      success: true,
      appointments,
    });
  } catch (error) {
    return next(error);
  }
});

router.patch('/:id/cancel', authGuard, async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    if (appointment.patientId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: you can only cancel your own appointment',
      });
    }

    if (appointment.status !== 'booked') {
      return res.status(400).json({
        success: false,
        message: `Cannot cancel an appointment with status '${appointment.status}'`,
      });
    }

    appointment.status = 'cancelled';
    await appointment.save();
    await appointment.populate('doctorId', 'name specialization');

    return res.status(200).json({
      success: true,
      appointment,
    });
  } catch (error) {
    return next(error);
  }
});

router.patch(
  '/:id/status',
  authGuard,
  authorize('doctor'),
  async (req, res, next) => {
    try {
      const appointment = await Appointment.findById(req.params.id);
      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found',
        });
      }

      const expectedNext = NEXT_STATUS[appointment.status];
      if (!expectedNext) {
        return res.status(400).json({
          success: false,
          message: `Cannot advance status from '${appointment.status}'`,
        });
      }

      if (req.body && req.body.status && req.body.status !== expectedNext) {
        return res.status(400).json({
          success: false,
          message: `Invalid status transition from '${appointment.status}' to '${req.body.status}'. Expected '${expectedNext}'.`,
        });
      }

      appointment.status = expectedNext;
      await appointment.save();
      await appointment.populate('doctorId', 'name specialization');

      return res.status(200).json({
        success: true,
        appointment,
      });
    } catch (error) {
      return next(error);
    }
  }
);

module.exports = router;

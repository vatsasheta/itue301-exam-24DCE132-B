const mongoose = require('mongoose');
const { ALLOWED_TIME_SLOTS, ALLOWED_VISIT_TYPES } = require('../models/Appointment');

function normalizeDateUTC(dateInput) {
  if (typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateInput.trim())) {
    return new Date(`${dateInput.trim()}T00:00:00.000Z`);
  }
  const parsed = new Date(dateInput);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return new Date(Date.UTC(parsed.getUTCFullYear(), parsed.getUTCMonth(), parsed.getUTCDate()));
}

function validateAppointment(req, res, next) {
  const { doctorId, date, timeSlot, visitType } = req.body || {};

  if (!doctorId || !mongoose.isValidObjectId(doctorId)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid or missing doctorId',
    });
  }

  if (!date) {
    return res.status(400).json({
      success: false,
      message: 'Appointment date is required',
    });
  }

  const normalizedDate = normalizeDateUTC(date);
  if (!normalizedDate || Number.isNaN(normalizedDate.getTime())) {
    return res.status(400).json({
      success: false,
      message: 'Invalid appointment date',
    });
  }

  const now = new Date();
  const todayUTC = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  if (normalizedDate < todayUTC) {
    return res.status(400).json({
      success: false,
      message: 'Appointment date cannot be in the past',
    });
  }

  if (!timeSlot || !ALLOWED_TIME_SLOTS.includes(timeSlot)) {
    return res.status(400).json({
      success: false,
      message: `Invalid timeSlot. Allowed slots: ${ALLOWED_TIME_SLOTS.join(', ')}`,
    });
  }

  if (visitType !== undefined && !ALLOWED_VISIT_TYPES.includes(visitType)) {
    return res.status(400).json({
      success: false,
      message: `Invalid visitType. Allowed types: ${ALLOWED_VISIT_TYPES.join(', ')}`,
    });
  }

  req.normalizedDate = normalizedDate;
  return next();
}

module.exports = validateAppointment;

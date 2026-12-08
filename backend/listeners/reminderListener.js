const appointmentEvents = require('../events/appointmentEvents');

appointmentEvents.on('appointment-booked', async ({ appointmentNo, doctorName, date, timeSlot }) => {
  try {
    const startTime = new Date().toISOString();
    console.log(
      `[REMINDER] start ${startTime} - Scheduling SMS reminder for ${appointmentNo} (${doctorName}, ${new Date(date).toISOString().slice(0, 10)} at ${timeSlot})`
    );

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const doneTime = new Date().toISOString();
    console.log(
      `[REMINDER] done ${doneTime} - SMS reminder sent for ${appointmentNo}`
    );
  } catch (error) {
    console.error(`[REMINDER] error for ${appointmentNo}:`, error.message);
  }
});

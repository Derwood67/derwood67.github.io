// Parent conference settings. Used by the sign-up page (/conferences/) and Control Center.
// Sign-ups are emailed to "email" through FormSubmit (formsubmit.co). No Google Sheet needed.
// Taken times are saved from Control Center into /classgate.json as "confBooked".
window.CONF = {
  teacher: "Mr. Echols",
  room: "Room 2",
  school: "Morehead Montessori Elementary",
  email: "darren_echols@dpsnc.net",
  first: "2026-12-04",          // first conference day (YEAR-MONTH-DAY); weekends are skipped
  last: "2026-12-17",           // last conference day
  times: ["14:30", "14:45", "15:00", "15:15"],  // start times, 24-hour clock
  minutes: 15
};

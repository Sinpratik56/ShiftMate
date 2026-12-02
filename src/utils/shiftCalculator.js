
const SHIFT_ORDER = ["A", "C", "B"];

const SHIFTS = {
  A: {
    start: "6:30 AM",
    end: "3:30 PM",
  },
  B: {
    start: "2:30 PM",
    end: "11:30 PM",
  },
  C: {
    start: "10:30 PM",
    end: "7:30 AM (next day)",
  },
};

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

// Convert YYYY-MM-DD into a UTC date
function parseDate(dateString) {
  if (
    typeof dateString !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(dateString)
  ) {
    throw new Error("Invalid date format.");
  }

  const [year, month, day] = dateString
    .split("-")
    .map(Number);

  const date = new Date(
    Date.UTC(year, month - 1, day)
  );

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new Error("Invalid calendar date.");
  }

  return date;
}

// Add or subtract days
function addDays(date, days) {
  const result = new Date(date);

  result.setUTCDate(
    result.getUTCDate() + days
  );

  return result;
}

// Calculate difference between dates
function getDayDifference(date1, date2) {
  return Math.round(
    (date2.getTime() - date1.getTime()) /
      (1000 * 60 * 60 * 24)
  );
}

// Format date as YYYY-MM-DD
function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

// Get shift according to rotation
function getShift(index) {
  const position =
    ((index % SHIFT_ORDER.length) +
      SHIFT_ORDER.length) %
    SHIFT_ORDER.length;

  return SHIFT_ORDER[position];
}

// Main shift calculation function
function calculateShift({
  employeeId,
  currentShift,
  weeklyOff,
  startDate,
  targetDate,
}) {
  // Validate required inputs
  if (
    !employeeId ||
    !currentShift ||
    !weeklyOff ||
    !startDate ||
    !targetDate
  ) {
    throw new Error(
      "Please fill in all employee details."
    );
  }

  // Validate shift
  if (!SHIFT_ORDER.includes(currentShift)) {
    throw new Error("Invalid shift selected.");
  }

  // Validate weekly off
  if (!WEEKDAYS.includes(weeklyOff)) {
    throw new Error("Invalid weekly off day.");
  }

  // Parse dates
  const baseDate = parseDate(startDate);
  const selectedDate = parseDate(targetDate);

  // Validate that starting date follows weekly off
  const weeklyOffIndex =
    WEEKDAYS.indexOf(weeklyOff);

  const expectedStartDay =
    (weeklyOffIndex + 1) % 7;

  if (baseDate.getUTCDay() !== expectedStartDay) {
    throw new Error(
      `The shift starting date must be the day after ${weeklyOff}.`
    );
  }

  // Calculate difference from reference date
  const dayDifference = getDayDifference(
    baseDate,
    selectedDate
  );

  // Determine seven-day cycle
  const cycleNumber = Math.floor(
    dayDifference / 7
  );

  const dayInCycle =
    ((dayDifference % 7) + 7) % 7;

  // Calculate cycle dates
  const cycleStartDate = addDays(
    baseDate,
    cycleNumber * 7
  );

  const cycleEndDate = addDays(
    cycleStartDate,
    5
  );

  const weeklyOffDate = addDays(
    cycleStartDate,
    6
  );

  // Determine whether selected date is weekly off
  const isWeeklyOff = dayInCycle === 6;

  // Determine the shift assigned to this cycle
  // On weekly off, the previous cycle's shift
  // is the shift that has just finished.
  const activeShift = getShift(
    SHIFT_ORDER.indexOf(currentShift) +
      cycleNumber
  );

  // Determine the next shift
  const nextShift = getShift(
    SHIFT_ORDER.indexOf(currentShift) +
      cycleNumber + 1
  );

  // Next shift starts after weekly off
  const nextShiftDate = addDays(
    cycleStartDate,
    7
  );

  // Get shift timing
  const shiftDetails = SHIFTS[activeShift];

  // Shift C ends at 7:30 AM on weekly-off day
  const isShiftCCarryover =
    isWeeklyOff && activeShift === "C";

  // Return calculated result
  return {
    employeeId,

    selectedDate: formatDate(selectedDate),

    day: WEEKDAYS[selectedDate.getUTCDay()],

    shift: isWeeklyOff ? null : activeShift,

    previousShift: isWeeklyOff
      ? activeShift
      : null,

    shiftStart: isWeeklyOff
      ? null
      : shiftDetails.start,

    shiftEnd: isWeeklyOff
      ? null
      : shiftDetails.end,

    weeklyOff,

    isWeeklyOff,

    isShiftCCarryover,

    status: isShiftCCarryover
      ? "Weekly Off - Shift C ends at 7:30 AM"
      : isWeeklyOff
        ? "Weekly Off"
        : "Working",

    cycleNumber: cycleNumber + 1,

    cycleStartDate: formatDate(
      cycleStartDate
    ),

    cycleEndDate: formatDate(
      cycleEndDate
    ),

    weeklyOffDate: formatDate(
      weeklyOffDate
    ),

    nextShift,

    nextShiftDate: formatDate(
      nextShiftDate
    ),

    nextShiftStart: SHIFTS[nextShift].start,

    nextShiftEnd: SHIFTS[nextShift].end,
  };
}

export {
  calculateShift,
  SHIFTS,
  SHIFT_ORDER,
  WEEKDAYS,
};


import { calculateShift } from "./shiftCalculator.js";

const testDates = [
  { date: "2026-11-17", expected: "A" },
  { date: "2026-11-22", expected: "A" },
  { date: "2026-11-23", expected: "Weekly Off" },
  { date: "2026-11-24", expected: "C" },
  { date: "2026-11-29", expected: "C" },
  { date: "2026-11-30", expected: "Weekly Off" },
  { date: "2026-12-01", expected: "B" },
  { date: "2026-12-06", expected: "B" },
  { date: "2026-12-07", expected: "Weekly Off" },
  { date: "2026-12-08", expected: "A" },
];

const employee = {
  employeeId: "EMP001",
  currentShift: "A",
  weeklyOff: "Monday",
  startDate: "2026-11-17",
};

const results = testDates.map((test) => {
  try {
    const result = calculateShift({
      ...employee,
      targetDate: test.date,
    });

    const actual = result.isWeeklyOff
      ? "Weekly Off"
      : result.shift;

    return {
      Date: test.date,
      Expected: test.expected,
      Actual: actual,
      Result: actual === test.expected ? "PASS" : "FAIL",
      NextShift: result.nextShift,
    };
  } catch (error) {
    return {
      Date: test.date,
      Expected: test.expected,
      Actual: error.message,
      Result: "ERROR",
      NextShift: "-",
    };
  }
});

console.table(results);

const passed = results.filter(
  (item) => item.Result === "PASS"
).length;

console.log(`Passed: ${passed}/${results.length}`);

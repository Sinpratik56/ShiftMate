
import {
  CheckCircle2,
  Clock,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

function ShiftResult({ result, language = "en" }) {
  const isHindi = language === "hi";

  const weekdays = {
    Monday: "सोमवार",
    Tuesday: "मंगलवार",
    Wednesday: "बुधवार",
    Thursday: "गुरुवार",
    Friday: "शुक्रवार",
    Saturday: "शनिवार",
    Sunday: "रविवार",
  };

  const text = {
    empty: isHindi ? "आपकी शिफ्ट यहाँ दिखाई देगी" : "Your shift will appear here",
    emptySub: isHindi
      ? "अपनी जानकारी भरें और शिफ्ट देखने के लिए बटन दबाएं।"
      : "Enter your details and press the button to see your shift.",
    working: isHindi ? "आपकी शिफ्ट" : "YOUR SHIFT",
    weeklyOff: isHindi ? "साप्ताहिक छुट्टी" : "WEEKLY OFF",
    nextShift: isHindi ? "अगली शिफ्ट" : "NEXT SHIFT",
    workingTime: isHindi ? "काम का समय" : "Working Time",
    startsOn: isHindi ? "शुरू होगी" : "Starts on",
    off: isHindi ? "आज छुट्टी है" : "Today is your weekly off",
    carryover: isHindi
      ? "पिछली रात की शिफ्ट सुबह 7:30 बजे समाप्त होगी।"
      : "The previous night shift ends at 7:30 AM.",
    noResult: isHindi ? "अभी कोई परिणाम नहीं" : "No result yet",
  };

  if (!result) {
    return (
      <div className="result-empty">

        <div className="empty-icon">
          <CalendarDays size={48} />
        </div>

        <h3>{text.empty}</h3>

        <p>{text.emptySub}</p>

      </div>
    );
  }

  const weeklyOffDay = isHindi
    ? weekdays[result.weeklyOff]
    : result.weeklyOff;

  const nextShiftDate = result.nextShiftDate
    ? new Date(`${result.nextShiftDate}T00:00:00`).toLocaleDateString(
        isHindi ? "hi-IN" : "en-IN",
        {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }
      )
    : "";

  const selectedShift = result.isWeeklyOff
    ? text.weeklyOff
    : isHindi
      ? `शिफ्ट ${result.shift}`
      : `SHIFT ${result.shift}`;

  const nextShiftLabel = isHindi
    ? `शिफ्ट ${result.nextShift}`
    : `SHIFT ${result.nextShift}`;

  return (
    <div className="shift-result">

      {/* RESULT HEADING */}
      <div className="result-confirmation">
        <CheckCircle2 size={23} />

        <span>
          {isHindi
            ? "आपकी शिफ्ट की जानकारी तैयार है"
            : "Your shift information is ready"}
        </span>
      </div>


      {/* MAIN SHIFT CARD */}
      <div
        className={`main-shift-card ${
          result.isWeeklyOff ? "weekly-off-main" : ""
        }`}
      >

        <div className="main-shift-name">

          <span>{text.working}</span>

          <h1>
            {result.isWeeklyOff
              ? isHindi
                ? "छुट्टी"
                : "OFF"
              : result.shift}
          </h1>

        </div>

        <div className="main-shift-divider"></div>

        <div className="working-time">

          <div className="working-time-heading">
            <Clock size={26} />
            <span>{text.workingTime}</span>
          </div>

          {result.isWeeklyOff ? (
            <div className="working-time-value">
              {text.off}
            </div>
          ) : (
            <div className="working-time-value">
              {result.shiftStart} – {result.shiftEnd}
            </div>
          )}

        </div>

      </div>


      {/* WEEKLY OFF AND NEXT SHIFT */}
      <div className="result-bottom-grid">

        {/* WEEKLY OFF */}
        <div className="result-info-card weekly-off-card">

          <CalendarDays size={34} />

          <div>
            <span>{text.weeklyOff}</span>

            <h2>{weeklyOffDay}</h2>
          </div>

        </div>


        {/* NEXT SHIFT */}
        <div className="result-info-card next-shift-card">

          <ArrowRight size={34} />

          <div>
            <span>{text.nextShift}</span>

            <h2>{nextShiftLabel}</h2>

            <p>
              {text.startsOn} {nextShiftDate}
            </p>
          </div>

        </div>

      </div>


      {/* SHIFT C CARRYOVER */}
      {result.isShiftCCarryover && (
        <div className="carryover-notice">
          <Clock size={20} />
          <span>{text.carryover}</span>
        </div>
      )}

    </div>
  );
}

export default ShiftResult;

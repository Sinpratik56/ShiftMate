
import { useState, useRef } from "react";

import {
  Layers,
  CalendarDays,
  IdCard,
  Search,
  RotateCcw,
  ChevronDown,
} from "lucide-react";

function EmployeeForm({ onCalculate, onClear, language = "en" }) {
  const isHindi = language === "hi";

  const [formData, setFormData] = useState({
    employeeId: "",
    currentShift: "",
    weeklyOff: "",
    startDate: "",
    targetDate: "",
  });

  const [error, setError] = useState("");

  const startDateRef = useRef(null);
  const targetDateRef = useRef(null);

  const text = {
    employeeId: isHindi ? "कर्मचारी आईडी" : "Employee ID",
    currentShift: isHindi ? "वर्तमान शिफ्ट" : "Current Ongoing Shift",
    weeklyOff: isHindi ? "साप्ताहिक छुट्टी" : "Weekly Off",
    startDate: isHindi ? "शिफ्ट शुरू होने की तारीख" : "Current Shift Starting Date",
    targetDate: isHindi ? "गणना के लिए तारीख चुनें" : "Select Date to Calculate",
    shiftA: isHindi ? "शिफ्ट A" : "Shift A",
    shiftB: isHindi ? "शिफ्ट B" : "Shift B",
    shiftC: isHindi ? "शिफ्ट C" : "Shift C",
    selectDay: isHindi ? "छुट्टी का दिन चुनें" : "Select weekly off",
    employeePlaceholder: isHindi ? "कर्मचारी आईडी दर्ज करें" : "Enter employee ID",
    selectDate: isHindi ? "तारीख चुनें" : "Select Date",
    calculate: isHindi ? "मेरी शिफ्ट दिखाएं" : "SHOW MY SHIFT",
    clear: isHindi ? "साफ करें" : "Clear",
    required: isHindi ? "कृपया सभी जानकारी भरें।" : "Please complete all fields.",
    calculationError: isHindi ? "शिफ्ट की गणना नहीं हो सकी।" : "Unable to calculate shift.",
  };

  const weekdays = [
    { value: "Monday", en: "Monday", hi: "सोमवार" },
    { value: "Tuesday", en: "Tuesday", hi: "मंगलवार" },
    { value: "Wednesday", en: "Wednesday", hi: "बुधवार" },
    { value: "Thursday", en: "Thursday", hi: "गुरुवार" },
    { value: "Friday", en: "Friday", hi: "शुक्रवार" },
    { value: "Saturday", en: "Saturday", hi: "शनिवार" },
    { value: "Sunday", en: "Sunday", hi: "रविवार" },
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleShiftSelect = (shift) => {
    setFormData((previous) => ({
      ...previous,
      currentShift: shift,
    }));

    setError("");
  };

  // Open the native calendar picker
  const openCalendar = (ref) => {
    const input = ref.current;

    if (!input) return;

    if (typeof input.showPicker === "function") {
      input.showPicker();
    } else {
      input.focus();
      input.click();
    }
  };

  // Display date as DD-MM-YYYY
  const formatDate = (date) => {
    if (!date) return "";

    const [year, month, day] = date.split("-");
    return `${day}-${month}-${year}`;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.employeeId.trim() ||
      !formData.currentShift ||
      !formData.weeklyOff ||
      !formData.startDate ||
      !formData.targetDate
    ) {
      setError(text.required);
      return;
    }

    try {
      onCalculate({
        ...formData,
        employeeId: formData.employeeId.trim(),
      });

      setError("");
    } catch (err) {
      setError(err.message || text.calculationError);
    }
  };

  const handleClear = () => {
    setFormData({
      employeeId: "",
      currentShift: "",
      weeklyOff: "",
      startDate: "",
      targetDate: "",
    });

    setError("");
    onClear();
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>

      {/* EMPLOYEE ID */}
      <div className="form-row">
        <label htmlFor="employeeId">
          <IdCard size={24} />
          <span>{text.employeeId}</span>
        </label>

        <input
          id="employeeId"
          type="text"
          name="employeeId"
          placeholder={text.employeePlaceholder}
          value={formData.employeeId}
          onChange={handleChange}
          autoComplete="off"
        />
      </div>

      {/* CURRENT SHIFT */}
      <div className="form-row">
        <label>
          <Layers size={24} />
          <span>{text.currentShift}</span>
        </label>

        <div className="shift-selection">
          {["A", "B", "C"].map((shift) => (
            <button
              key={shift}
              type="button"
              className={`shift-option ${
                formData.currentShift === shift ? "selected" : ""
              }`}
              onClick={() => handleShiftSelect(shift)}
              aria-pressed={formData.currentShift === shift}
            >
              {formData.currentShift === shift && (
                <span className="shift-check">✓</span>
              )}

              {text[`shift${shift}`]}
            </button>
          ))}
        </div>
      </div>

      {/* WEEKLY OFF */}
      <div className="form-row">
        <label htmlFor="weeklyOff">
          <CalendarDays size={24} />
          <span>{text.weeklyOff}</span>
        </label>

        <select
          id="weeklyOff"
          name="weeklyOff"
          value={formData.weeklyOff}
          onChange={handleChange}
        >
          <option value="">{text.selectDay}</option>

          {weekdays.map((day) => (
            <option key={day.value} value={day.value}>
              {isHindi ? day.hi : day.en}
            </option>
          ))}
        </select>
      </div>

      {/* CURRENT SHIFT STARTING DATE */}
      <div className="form-row">
        <label htmlFor="startDate">
          <CalendarDays size={24} />
          <span>{text.startDate}</span>
        </label>

        <div className="date-picker-control">
          <button
            type="button"
            className={`date-select-button ${
              formData.startDate ? "date-selected" : ""
            }`}
            onClick={() => openCalendar(startDateRef)}
            aria-label={text.startDate}
          >
            <span>
              {formData.startDate
                ? formatDate(formData.startDate)
                : text.selectDate}
            </span>

            <CalendarDays size={21} />
          </button>

          <input
            ref={startDateRef}
            id="startDate"
            type="date"
            name="startDate"
            className="native-date-picker"
            value={formData.startDate}
            onChange={handleChange}
            tabIndex={-1}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* TARGET DATE */}
      <div className="form-row">
        <label htmlFor="targetDate">
          <CalendarDays size={24} />
          <span>{text.targetDate}</span>
        </label>

        <div className="date-picker-control">
          <button
            type="button"
            className={`date-select-button ${
              formData.targetDate ? "date-selected" : ""
            }`}
            onClick={() => openCalendar(targetDateRef)}
            aria-label={text.targetDate}
          >
            <span>
              {formData.targetDate
                ? formatDate(formData.targetDate)
                : text.selectDate}
            </span>

            <CalendarDays size={21} />
          </button>

          <input
            ref={targetDateRef}
            id="targetDate"
            type="date"
            name="targetDate"
            className="native-date-picker"
            value={formData.targetDate}
            onChange={handleChange}
            tabIndex={-1}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="form-error" role="alert">
          {error}
        </div>
      )}

      {/* BUTTONS */}
      <div className="form-actions">
        <button type="submit" className="show-shift-btn">
          <Search size={27} />
          <span>{text.calculate}</span>
        </button>

        <button
          type="button"
          className="form-clear-btn"
          onClick={handleClear}
          title={text.clear}
        >
          <RotateCcw size={18} />
          {text.clear}
        </button>
      </div>

    </form>
  );
}

export default EmployeeForm;

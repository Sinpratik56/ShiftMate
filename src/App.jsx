
import { useState } from "react";

import {
  CalendarCheck,
  Clock,
  UserRound,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

import EmployeeForm from "./components/EmployeeForm";
import ShiftResult from "./components/ShiftResult";

import { calculateShift } from "./utils/shiftCalculator";

import "./App.css";

function App() {
  const [language, setLanguage] = useState("en");
  const [result, setResult] = useState(null);

  const isHindi = language === "hi";

  const handleCalculate = (formData) => {
    const calculatedResult = calculateShift(formData);
    setResult(calculatedResult);
  };

  const handleClear = () => {
    setResult(null);
  };

  return (
    <div className="shiftmate-app">

      {/* HEADER */}
      <header className="app-header">

        <div className="header-brand">

          <div className="header-logo">
            <CalendarCheck size={39} />
            <Clock size={20} className="logo-clock" />
          </div>

          <div className="brand-divider"></div>

          <div className="brand-details">
            <h1>
              Shift<span>Mate</span>
            </h1>

            <p>
              {isHindi
                ? "कर्मचारी शिफ्ट जानकारी"
                : "Employee Shift Lookup"}
            </p>
          </div>

        </div>

        <div className="language-switch">

          <button
            type="button"
            className={language === "en" ? "language-active" : ""}
            onClick={() => setLanguage("en")}
          >
            English
          </button>

          <button
            type="button"
            className={language === "hi" ? "language-active" : ""}
            onClick={() => setLanguage("hi")}
          >
            हिन्दी
          </button>

        </div>

      </header>


      {/* MAIN DASHBOARD */}
      <main className="dashboard-main">

        <div className="dashboard-grid">

          {/* EMPLOYEE FORM */}
          <section className="dashboard-card form-card">

            <div className="panel-heading form-heading">

              <div className="panel-icon">
                <UserRound size={29} />
              </div>

              <div>
                <h2>
                  {isHindi ? "अपनी शिफ्ट देखें" : "Find Your Shift"}
                </h2>

                <p>
                  {isHindi
                    ? "अपनी शिफ्ट जानने के लिए नीचे जानकारी भरें।"
                    : "Enter the details below and check your shift."}
                </p>
              </div>

            </div>

            <EmployeeForm
              language={language}
              onCalculate={handleCalculate}
              onClear={handleClear}
            />

          </section>


          {/* SHIFT RESULT */}
          <section className="dashboard-card result-card">

            <div className="panel-heading result-heading">

              <div className="panel-icon">
                <CheckCircle2 size={29} />
              </div>

              <div>
                <h2>
                  {isHindi
                    ? "आपकी शिफ्ट का परिणाम"
                    : "Your Shift Result"}
                </h2>

                <p>
                  {isHindi
                    ? "चुनी गई तारीख के अनुसार आपकी शिफ्ट।"
                    : "Based on the selected date and your shift rotation."}
                </p>
              </div>

            </div>

            <ShiftResult
              result={result}
              language={language}
            />

          </section>

        </div>

      </main>


      {/* FOOTER */}
      <footer className="app-footer">

        <div className="footer-brand">
          <CalendarCheck size={23} />

          <div>
            <strong>ShiftMate</strong>
            <span>
              {isHindi
                ? "कर्मचारी शिफ्ट जानकारी प्रणाली"
                : "Employee Shift Management"}
            </span>
          </div>
        </div>

        <div className="footer-privacy">
          <ShieldCheck size={17} />

          <span>
            {isHindi
              ? "आपकी जानकारी कहीं सेव नहीं होती।"
              : "Your employee information is not stored."}
          </span>
        </div>

        <div className="footer-copyright">
          <span>© {new Date().getFullYear()} ShiftMate</span>
          <span className="created-by">Created by Pratik Singh</span>
        </div>

      </footer>

    </div>
  );
}

export default App;

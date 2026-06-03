const { useState } = React;

/**
 * Calculator component – a simple arithmetic calculator built with React.
 * No external props are required; all state is managed internally.
 */
function Calculator() {
  /** Current value shown on the display. */
  const [display, setDisplay] = useState("0");
  /** Previous numeric value entered before an operator. */
  const [prev, setPrev] = useState(null);
  /** Currently selected operator (+, -, *, /). */
  const [operator, setOperator] = useState(null);
  /** Determines if the next digit should overwrite the display. */
  const [overwrite, setOverwrite] = useState(false);

  /** Append a digit (0‑9) to the display. */
  const appendDigit = (digit) => {
    if (overwrite) {
      setDisplay(digit);
      setOverwrite(false);
    } else {
      setDisplay((prev) => (prev === "0" ? digit : prev + digit));
    }
  };

  /** Choose an operator and prepare for the next operand. */
  const chooseOperator = (op) => {
    if (operator && !overwrite) {
      compute();
    }
    setPrev(parseFloat(display));
    setOperator(op);
    setOverwrite(true);
  };

  /** Execute the pending calculation. */
  const compute = () => {
    if (operator == null || prev == null) return;
    const current = parseFloat(display);
    let result;
    switch (operator) {
      case "+":
        result = prev + current;
        break;
      case "-":
        result = prev - current;
        break;
      case "*":
        result = prev * current;
        break;
      case "/":
        result = current !== 0 ? prev / current : "Error";
        break;
      default:
        return;
    }
    setDisplay(String(result));
    setPrev(null);
    setOperator(null);
    setOverwrite(true);
  };

  /** Clear all state, resetting the calculator. */
  const clearAll = () => {
    setDisplay("0");
    setPrev(null);
    setOperator(null);
    setOverwrite(false);
  };

  /** Toggle the sign of the current display value. */
  const toggleSign = () => {
    setDisplay((d) => (d.startsWith("-") ? d.slice(1) : "-" + d));
  };

  /** Convert current display value to a percentage. */
  const percent = () => {
    setDisplay((d) => String(parseFloat(d) / 100));
  };

  /** Append a decimal point if one is not already present. */
  const addDecimal = () => {
    if (overwrite) {
      setDisplay("0.");
      setOverwrite(false);
      return;
    }
    if (!display.includes(".")) {
      setDisplay((d) => d + ".");
    }
  };

  /** Helper to create a button element with optional className. */
  const button = (label, onClick, className = "") => (
    <button className={className} onClick={onClick} aria-label={label}>
      {label}
    </button>
  );

  return (
    <div className="calculator">
      <div className="display" aria-live="polite">{display}</div>
      <div className="buttons">
        {button("C", clearAll, "span-two")}
        {button("±", toggleSign)}
        {button("%", percent)}
        {button("÷", () => chooseOperator("/"), "operator")}
        {button("7", () => appendDigit("7"))}
        {button("8", () => appendDigit("8"))}
        {button("9", () => appendDigit("9"))}
        {button("×", () => chooseOperator("*"), "operator")}
        {button("4", () => appendDigit("4"))}
        {button("5", () => appendDigit("5"))}
        {button("6", () => appendDigit("6"))}
        {button("-", () => chooseOperator("-"), "operator")}
        {button("1", () => appendDigit("1"))}
        {button("2", () => appendDigit("2"))}
        {button("3", () => appendDigit("3"))}
        {button("+", () => chooseOperator("+"), "operator")}
        {button("0", () => appendDigit("0"), "span-two")}
        {button(".", addDecimal)}
        {button("=", compute, "operator")}
      </div>
    </div>
  );
}

// PropTypes definition – currently the component receives no external props.
Calculator.propTypes = {};

ReactDOM.createRoot(document.getElementById("root")).render(<Calculator />);

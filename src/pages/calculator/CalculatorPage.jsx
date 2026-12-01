import { useState } from "react";
import "./CalculatorPage.css";

function CalculatorPage() {
  const [a, setA] = useState("");
  const [op, setOp] = useState("");
  const [b, setB] = useState("");
  const [message, setMessage] = useState("");

  // 0.1 + 0.2 のようなずれをなくして、文字にする
  const toText = (value) => {
    if (Math.abs(value) >= 1e15) {
      return String(value);
    }
    return String(Math.round(value * 1e10) / 1e10);
  };

  // 今入力している側の数（演算子の前なら a、後なら b）
  const current = op === "" ? a : b;

  const setCurrent = (text) => {
    if (op === "") {
      setA(text);
    } else {
      setB(text);
    }
  };

  const showError = (text) => {
    setMessage(text);
    setA("");
    setOp("");
    setB("");
  };

  const pressNumber = (n) => {
    setMessage("");
    setCurrent(current + n);
  };

  const pressDot = () => {
    setMessage("");
    if (current === "") {
      setCurrent("0.");
    } else if (!current.includes(".")) {
      setCurrent(current + ".");
    }
  };

  const pressConstant = (value) => {
    setMessage("");
    setCurrent(toText(value));
  };

  const pressOperator = (o) => {
    if (a !== "" && b === "") {
      setOp(o);
    }
  };

  // 1 つの数に使う関数（sin、√ など）
  const pressFunction = (name) => {
    if (current === "") {
      return;
    }
    const x = Number(current);
    let result = 0;
    let error = "";

    if (name === "sin") {
      result = Math.sin((x * Math.PI) / 180);
    }
    if (name === "cos") {
      result = Math.cos((x * Math.PI) / 180);
    }
    if (name === "tan") {
      if (x % 180 === 90 || x % 180 === -90) {
        error = "tanは定義できません";
      } else {
        result = Math.tan((x * Math.PI) / 180);
      }
    }
    if (name === "√") {
      if (x < 0) {
        error = "負の数の√はできません";
      } else {
        result = Math.sqrt(x);
      }
    }
    if (name === "log") {
      if (x <= 0) {
        error = "0以下のlogはできません";
      } else {
        result = Math.log10(x);
      }
    }
    if (name === "ln") {
      if (x <= 0) {
        error = "0以下のlnはできません";
      } else {
        result = Math.log(x);
      }
    }
    if (name === "x²") {
      result = x * x;
    }
    if (name === "1/x") {
      if (x === 0) {
        error = "0では割れません";
      } else {
        result = 1 / x;
      }
    }
    if (name === "n!") {
      if (!Number.isInteger(x) || x < 0 || x > 170) {
        error = "階乗は0〜170の整数だけです";
      } else {
        result = 1;
        for (let i = 2; i <= x; i++) {
          result = result * i;
        }
      }
    }

    if (error !== "") {
      setMessage(error);
      return;
    }
    setMessage("");
    setCurrent(toText(result));
  };

  const pressSign = () => {
    if (current !== "") {
      setCurrent(toText(-Number(current)));
    }
  };

  const pressEqual = () => {
    if (a !== "" && op !== "" && b !== "") {
      const x = Number(a);
      const y = Number(b);
      let result = 0;
      if (op === "+") {
        result = x + y;
      }
      if (op === "-") {
        result = x - y;
      }
      if (op === "×") {
        result = x * y;
      }
      if (op === "÷") {
        if (y === 0) {
          showError("0では割れません");
          return;
        }
        result = x / y;
      }
      if (op === "^") {
        result = Math.pow(x, y);
      }
      if (!isFinite(result)) {
        showError("計算できません");
        return;
      }
      setA(toText(result));
      setOp("");
      setB("");
    }
  };

  const pressClear = () => {
    setA("");
    setOp("");
    setB("");
    setMessage("");
  };

  return (
    <div className="calculator">
      <h1>おもしろ電卓</h1>
      <div className="display">
        {a === "" ? "0" : a} {op} {b}
      </div>
      <p className="message">{message}</p>
      <div className="functions">
        {["sin", "cos", "tan", "√", "log", "ln", "x²", "1/x", "n!"].map((f) => (
          <button key={f} onClick={() => pressFunction(f)}>
            {f}
          </button>
        ))}
        <button onClick={() => pressConstant(Math.PI)}>π</button>
        <button onClick={() => pressConstant(Math.E)}>e</button>
        <button onClick={() => pressOperator("^")}>^</button>
      </div>
      <div className="buttons">
        <button className="number" onClick={() => pressNumber("7")}>
          7
        </button>
        <button className="number" onClick={() => pressNumber("8")}>
          8
        </button>
        <button className="number" onClick={() => pressNumber("9")}>
          9
        </button>
        <button className="operator" onClick={() => pressOperator("÷")}>
          ÷
        </button>
        <button className="number" onClick={() => pressNumber("4")}>
          4
        </button>
        <button className="number" onClick={() => pressNumber("5")}>
          5
        </button>
        <button className="number" onClick={() => pressNumber("6")}>
          6
        </button>
        <button className="operator" onClick={() => pressOperator("×")}>
          ×
        </button>
        <button className="number" onClick={() => pressNumber("1")}>
          1
        </button>
        <button className="number" onClick={() => pressNumber("2")}>
          2
        </button>
        <button className="number" onClick={() => pressNumber("3")}>
          3
        </button>
        <button className="operator" onClick={() => pressOperator("-")}>
          -
        </button>
        <button className="number" onClick={() => pressNumber("0")}>
          0
        </button>
        <button className="number" onClick={pressDot}>
          .
        </button>
        <button className="number" onClick={pressSign}>
          ±
        </button>
        <button className="operator" onClick={() => pressOperator("+")}>
          +
        </button>
        <button className="clear" onClick={pressClear}>
          C
        </button>
        <button className="equal" onClick={pressEqual}>
          =
        </button>
      </div>
    </div>
  );
}

export default CalculatorPage;

import { useState } from "react";
import { Link } from "react-router";
import "./ScientificPage.css";

function ScientificPage() {
  const [first, setFirst] = useState("");
  const [operator, setOperator] = useState("");
  const [second, setSecond] = useState("");
  const [message, setMessage] = useState("");
  const [answered, setAnswered] = useState(false);

  // 0.1 + 0.2 のようなずれをなくして、文字にする
  const toText = (value) => {
    if (Math.abs(value) >= 1e15) {
      return String(value);
    }
    return String(Math.round(value * 1e10) / 1e10);
  };

  // 今入力している側の数（演算子の前なら first、後なら second）
  const current = operator === "" ? first : second;

  const setCurrent = (text) => {
    if (operator === "") {
      setFirst(text);
    } else {
      setSecond(text);
    }
  };

  const showError = (text) => {
    setMessage(text);
    setFirst("");
    setOperator("");
    setSecond("");
  };

  const pushNumber = (n) => {
    setMessage("");
    if (answered) {
      setFirst(n);
      setAnswered(false);
    } else {
      setCurrent(current + n);
    }
  };

  const pushDot = () => {
    setMessage("");
    if (answered) {
      setFirst("0.");
      setAnswered(false);
    } else if (current === "") {
      setCurrent("0.");
    } else if (!current.includes(".")) {
      setCurrent(current + ".");
    }
  };

  const pushConstant = (value) => {
    setMessage("");
    setCurrent(toText(value));
  };

  const pushOperator = (o) => {
    if (first !== "" && second === "") {
      setOperator(o);
      setAnswered(false);
    }
  };

  // 1 つの数に使う関数（sin、√ など）
  const pushFunction = (name) => {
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

  const pushSign = () => {
    if (current !== "") {
      setCurrent(toText(-Number(current)));
    }
  };

  const calculate = () => {
    if (first !== "" && operator !== "" && second !== "") {
      const x = Number(first);
      const y = Number(second);
      let result = 0;
      if (operator === "+") {
        result = x + y;
      }
      if (operator === "-") {
        result = x - y;
      }
      if (operator === "×") {
        result = x * y;
      }
      if (operator === "÷") {
        if (y === 0) {
          showError("0では割れません");
          return;
        }
        result = x / y;
      }
      if (operator === "^") {
        result = Math.pow(x, y);
      }
      if (!isFinite(result)) {
        showError("計算できません");
        return;
      }
      setFirst(toText(result));
      setOperator("");
      setSecond("");
      setAnswered(true);
    }
  };

  const clear = () => {
    setFirst("");
    setOperator("");
    setSecond("");
    setMessage("");
    setAnswered(false);
  };

  // C：1 つだけ消す。答えが出た直後は、消す対象がないので全部消す
  const deleteOne = () => {
    setMessage("");
    if (answered) {
      clear();
    } else if (second !== "") {
      setSecond(second.slice(0, -1));
    } else if (operator !== "") {
      setOperator("");
    } else {
      setFirst(first.slice(0, -1));
    }
  };

  return (
    <div className="scientific-page">
      <div className="scientific">
        <Link to="/">← 一覧に戻る</Link>
        <h1>関数電卓</h1>
        <div className="display">
          {first === "" ? "0" : first} {operator} {second}
        </div>
        <p className="message">{message}</p>
        <div className="functions">
          {["sin", "cos", "tan", "√", "log", "ln", "x²", "1/x", "n!"].map((f) => (
            <button key={f} onClick={() => pushFunction(f)}>
              {f}
            </button>
          ))}
          <button onClick={() => pushConstant(Math.PI)}>π</button>
          <button onClick={() => pushConstant(Math.E)}>e</button>
          <button onClick={() => pushOperator("^")}>^</button>
        </div>
        <div className="buttons">
          <button className="number" onClick={() => pushNumber("7")}>
            7
          </button>
          <button className="number" onClick={() => pushNumber("8")}>
            8
          </button>
          <button className="number" onClick={() => pushNumber("9")}>
            9
          </button>
          <button className="operator" onClick={() => pushOperator("÷")}>
            ÷
          </button>
          <button className="number" onClick={() => pushNumber("4")}>
            4
          </button>
          <button className="number" onClick={() => pushNumber("5")}>
            5
          </button>
          <button className="number" onClick={() => pushNumber("6")}>
            6
          </button>
          <button className="operator" onClick={() => pushOperator("×")}>
            ×
          </button>
          <button className="number" onClick={() => pushNumber("1")}>
            1
          </button>
          <button className="number" onClick={() => pushNumber("2")}>
            2
          </button>
          <button className="number" onClick={() => pushNumber("3")}>
            3
          </button>
          <button className="operator" onClick={() => pushOperator("-")}>
            -
          </button>
          <button className="number" onClick={() => pushNumber("0")}>
            0
          </button>
          <button className="number" onClick={pushDot}>
            .
          </button>
          <button className="number" onClick={pushSign}>
            ±
          </button>
          <button className="operator" onClick={() => pushOperator("+")}>
            +
          </button>
          <button className="clear" onClick={clear}>
            AC
          </button>
          <button className="delete" onClick={deleteOne}>
            C
          </button>
          <button className="equal" onClick={calculate}>
            =
          </button>
        </div>
      </div>
    </div>
  );
}

export default ScientificPage;

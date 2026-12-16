import { useState } from "react";
import { Link } from "react-router";
import "./BinaryPage.css";

function BinaryPage() {
  const [first, setFirst] = useState("");
  const [operator, setOperator] = useState("");
  const [second, setSecond] = useState("");
  const [message, setMessage] = useState("");
  // = で答えを出した直後かどうか。直後に数字を押したら、新しい計算として始める
  const [answered, setAnswered] = useState(false);

  const pushNumber = (n) => {
    setMessage("");
    if (answered) {
      setFirst(n);
      setAnswered(false);
      return;
    }
    if (operator === "") {
      setFirst(first + n);
    } else {
      setSecond(second + n);
    }
  };

  const pushOperator = (o) => {
    if (first !== "" && second === "") {
      setOperator(o);
      setAnswered(false);
    }
  };

  const calculate = () => {
    if (first !== "" && operator !== "" && second !== "") {
      const x = parseInt(first, 2);
      const y = parseInt(second, 2);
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
          setMessage("0では割れません");
          setFirst("");
          setOperator("");
          setSecond("");
          return;
        }
        result = Math.trunc(x / y);
      }

      if (operator === "AND") {
        result = x & y;
      }
      if (operator === "OR") {
        result = x | y;
      }
      if (operator === "XOR") {
        result = x ^ y;
      }

      setFirst(result.toString(2));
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

  const deleteOne = () => {
    setMessage("");

    if (second !== "") {
      setSecond(second.slice(0, -1));
    } else if (operator !== "") {
      setOperator("");
    } else if (first !== "") {
      const newFirst = first.slice(0, -1);

      if (newFirst === "-") {
        setFirst("");
      } else {
        setFirst(newFirst);
      }
    }

    setAnswered(false);
  };

  const toDecimal = (value) => {
    if (value === "") {
      return "";
    }
    return String(parseInt(value, 2));
  };

  return (
    <div className="binary-page">
      <div className="binary">
        <h1>2進数電卓</h1>
        <div className="display">
          {first === "" ? "0" : first} {operator} {second}
        </div>

        <div className="decimal">
          {toDecimal(first)} {operator} {toDecimal(second)}
        </div>

        <p className="message">{message}</p>
        <div className="buttons">
          <button className="number" onClick={() => pushNumber("0")}>
            0
          </button>
          <button className="number" onClick={() => pushNumber("1")}>
            1
          </button>
          <button className="operator" onClick={() => pushOperator("+")}>
            +
          </button>
          <button className="operator" onClick={() => pushOperator("-")}>
            -
          </button>
          <button className="operator" onClick={() => pushOperator("×")}>
            ×
          </button>
          <button className="operator" onClick={() => pushOperator("÷")}>
            ÷
          </button>
          <button className="operator" onClick={() => pushOperator("AND")}>
            AND
          </button>
          <button className="operator" onClick={() => pushOperator("OR")}>
            OR
          </button>
          <button className="operator" onClick={() => pushOperator("XOR")}>
            XOR
          </button>
          <button className="clear wide" onClick={clear}>
            AC
          </button>
          <button className="delete wide" onClick={deleteOne}>
            C
          </button>
          <button className="equal" onClick={calculate}>
            =
          </button>
        </div>
        <Link className="back" to="/">
          一覧に戻る
        </Link>
      </div>
    </div>
  );
}

export default BinaryPage;

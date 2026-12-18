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

  // 小数点を入力する
  const pushPoint = () => {
    setMessage("");

    if (answered) {
      setFirst("0.");
      setAnswered(false);
      return;
    }

    if (operator === "") {
      if (!first.includes(".")) {
        setFirst(first === "" ? "0." : first + ".");
      }
    } else {
      if (!second.includes(".")) {
        setSecond(second === "" ? "0." : second + ".");
      }
    }
  };

  const pushOperator = (o) => {
    if (first !== "" && second === "") {
      setOperator(o);
      setAnswered(false);
    }
  };

  // 2進数を10進数に変換する（小数対応）
  const binaryToDecimal = (value) => {
    const negative = value.startsWith("-");
    const number = negative ? value.slice(1) : value;
    const parts = number.split(".");

    let result = parseInt(parts[0] || "0", 2);

    if (parts.length === 2) {
      for (let i = 0; i < parts[1].length; i++) {
        result += Number(parts[1][i]) / 2 ** (i + 1);
      }
    }

    return negative ? -result : result;
  };

  const calculate = () => {
    if (first !== "" && operator !== "" && second !== "") {
      const x = binaryToDecimal(first);
      const y = binaryToDecimal(second);
      let result = 0;

      // 論理演算は32ビット整数のみ対応
      if (operator === "AND" || operator === "OR" || operator === "XOR") {
        if (!Number.isInteger(x) || !Number.isInteger(y)) {
          setMessage("論理演算は整数のみ対応しています");
          return;
        }

        if (
          x < -2147483648 ||
          x > 2147483647 ||
          y < -2147483648 ||
          y > 2147483647
        ) {
          setMessage("論理演算の範囲を超えています");
          return;
        }
      }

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

        result = x / y;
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

      if (!Number.isFinite(result)) {
        setMessage("計算できる範囲を超えています");
        return;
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

    return String(binaryToDecimal(value));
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
          <button className="clear wide" onClick={clear}>
            AC
          </button>
          <button className="delete wide" onClick={deleteOne}>
            C
          </button>
          <button className="number" onClick={() => pushNumber("0")}>
            0
          </button>
          <button className="number" onClick={() => pushNumber("1")}>
            1
          </button>
          <button className="number" onClick={pushPoint}>
            .
          </button>
          <button className="equal" onClick={calculate}>
            =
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
          <button className="operator wide" onClick={() => pushOperator("XOR")}>
            XOR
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

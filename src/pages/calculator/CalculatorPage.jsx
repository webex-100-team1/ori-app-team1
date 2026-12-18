import { useState } from "react";
import { Link } from "react-router";
import "./CalculatorPage.css";

function CalculatorPage() {
  const [first, setFirst] = useState("");
  const [operator, setOperator] = useState("");
  const [second, setSecond] = useState("");
  const [message, setMessage] = useState("");
  // = で答えを出した直後かどうか。直後に数字を押したら、新しい計算として始める
  const [answered, setAnswered] = useState(false);

  // 数字を入力する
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

  // パーセントの計算
  const percent = () => {
    setMessage("");

    if (operator === "" && first !== "") {
      setFirst(String(Number((Number(first) / 100).toPrecision(15))));
      setAnswered(true);
    } else if (second !== "") {
      if (operator === "+" || operator === "-") {
        setSecond(
          String(Number(((Number(first) * Number(second)) / 100).toPrecision(15))),
        );
      } else {
        setSecond(String(Number((Number(second) / 100).toPrecision(15))));
      }
    }
  };

  // 演算ボタン
  const pushOperator = (o) => {
    if (first !== "" && second === "") {
      setOperator(o);
      setAnswered(false);
    }
  };

  // 計算する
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
          setMessage("0では割れません");
          setFirst("");
          setOperator("");
          setSecond("");
          return;
        }

        result = x / y;
      }

      setFirst(String(Number(result.toPrecision(15))));
      setOperator("");
      setSecond("");
      setAnswered(true);
    }
  };

  // AC：全消去
  const clear = () => {
    setFirst("");
    setOperator("");
    setSecond("");
    setMessage("");
    setAnswered(false);
  };

  // C：1 つだけ消す。答えが出た直後は消す対象がないので、全部消す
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
    <div className="normal-page">
      <div className="normal-calculator">
        <h1>ノーマル電卓</h1>

        <div className="normal-display">
          {first === "" ? "0" : first} {operator} {second}
        </div>

        <p className="normal-message">{message}</p>

        <div className="normal-buttons">
          <button className="clear" onClick={clear}>
            AC
          </button>
          <button className="delete" onClick={deleteOne}>
            C
          </button>
          <button className="operator" onClick={percent}>
            %
          </button>
          <button className="operator" onClick={() => pushOperator("+")}>
            +
          </button>

          <button className="number" onClick={() => pushNumber("7")}>
            7
          </button>
          <button className="number" onClick={() => pushNumber("8")}>
            8
          </button>
          <button className="number" onClick={() => pushNumber("9")}>
            9
          </button>
          <button className="operator" onClick={() => pushOperator("-")}>
            -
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
          <button className="operator" onClick={() => pushOperator("÷")}>
            ÷
          </button>

          <button className="number wide" onClick={() => pushNumber("0")}>
            0
          </button>
          <button className="number" onClick={pushPoint}>
            .
          </button>
          <button className="equal" onClick={calculate}>
            =
          </button>
        </div>

        <Link className="normal-back" to="/">
          一覧に戻る
        </Link>
      </div>
    </div>
  );
}

export default CalculatorPage;

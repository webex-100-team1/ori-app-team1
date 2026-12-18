import { lazy, Suspense, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { addDoc, collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebase.js";
import EffectBoundary from "./EffectBoundary.jsx";
import "./PrankPage.css";

// 演出のファイルは、使うときに初めて読み込む。壊れていても、ほかのページは開ける
const CrackEffect = lazy(() => import("./CrackEffect.jsx"));

function PrankPage(props) {
  const navigate = useNavigate();
  const [first, setFirst] = useState("");
  const [operator, setOperator] = useState("");
  const [second, setSecond] = useState("");
  const [message, setMessage] = useState("");
  // = で答えを出した直後かどうか。直後に数字を押したら、新しい計算として始める
  const [answered, setAnswered] = useState(false);
  // どの演出を出しているか（"shake" / "grow" / "freeze" / "error"）。出していないときは ""
  const [effect, setEffect] = useState("");

  const beep = () => {
    const audioContext = new AudioContext();
    const oscillator = audioContext.createOscillator();
    oscillator.frequency.value = 880;
    oscillator.connect(audioContext.destination);
    oscillator.onended = () => audioContext.close();
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.2);
  };

  useEffect(() => {
    if (effect === "error") {
      beep();
      const timer = setInterval(beep, 500);
      return () => clearInterval(timer);
    }
    // 画面が割れる演出が終わったら、元に戻す
    if (effect === "grow") {
      const timer = setTimeout(() => setEffect(""), 3400);
      return () => clearTimeout(timer);
    }
  }, [effect]);

  const saveAchievement = async (name) => {
    const snapshot = await getDocs(
      query(
        collection(db, "achievements"),
        where("uid", "==", props.user.uid),
        where("name", "==", name),
      ),
    );
    if (snapshot.empty) {
      await addDoc(collection(db, "achievements"), {
        uid: props.user.uid,
        userName: props.user.displayName,
        name: name,
        createdAt: Date.now(),
      });
    }
  };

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

  const calculate = async () => {
    setEffect("");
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
          setEffect("error");
          setFirst("");
          setOperator("");
          setSecond("");
          await saveAchievement("暴走するエラー");
          return;
        }
        result = x / y;
      }

      // 777 は、ほかの演出より先に調べる
      if (result === 777) {
        await saveAchievement("777");
        navigate("/slot");
        return;
      }
      let achievementName = "";
      if (operator === "÷" && !Number.isInteger(result)) {
        setEffect("shake");
        achievementName = "ふるえる数字";
      }
      if (operator === "+" && result >= 100) {
        setEffect("grow");
        achievementName = "ふくらむ数字";
      }
      if (operator === "-" && result < 0) {
        setEffect("freeze");
        achievementName = "こおる画面";
      }

      setFirst(String(result));
      setOperator("");
      setSecond("");
      setAnswered(true);

      if (achievementName !== "") {
        await saveAchievement(achievementName);
      }
    }
  };

  const clear = () => {
    setFirst("");
    setOperator("");
    setSecond("");
    setMessage("");
    setAnswered(false);
    setEffect("");
  };

  return (
    <div className="prank-page">
      <div className={"prank " + effect}>
        <h1>いたずら電卓</h1>
        <div className="display">
          {first === "" ? "0" : first} {operator} {second}
        </div>
        <p className="message">{message}</p>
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
          <button className="clear" onClick={clear}>
            C
          </button>
          <button className="equal" onClick={calculate}>
            =
          </button>
          <button className="operator" onClick={() => pushOperator("+")}>
            +
          </button>
        </div>
        <Link className="back" to="/">
          一覧に戻る
        </Link>
        {effect === "error" ? <div className="error-cover">💀</div> : ""}
        {effect === "grow" ? (
          <EffectBoundary>
            <Suspense fallback={null}>
              <CrackEffect number={first} />
            </Suspense>
          </EffectBoundary>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}

export default PrankPage;

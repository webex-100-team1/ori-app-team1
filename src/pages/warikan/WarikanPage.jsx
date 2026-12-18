import { useState, useEffect } from "react";
import { Link } from "react-router";
import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  where,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../../firebase.js";
import "./WarikanPage.css";

function WarikanPage(props) {
  const [first, setFirst] = useState("");
  const [operator, setOperator] = useState("");
  const [second, setSecond] = useState("");
  const [message, setMessage] = useState("");
  const [answered, setAnswered] = useState(false);
  const [title, setTitle] = useState("");
  const [people, setPeople] = useState("");
  const [warikans, setWarikans] = useState([]);

  // 数字ボタン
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

  // 電卓の計算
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

  // C：1文字削除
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

  // 飲み会の名前を変更
  const changeTitle = (e) => {
    setTitle(e.target.value);
  };

  // 人数を変更
  const changePeople = (e) => {
    setPeople(e.target.value);
  };

  // 自分の割り勘記録を取得
  const getWarikans = async () => {
    const snapshot = await getDocs(
      query(
        collection(db, "warikans"),
        where("uid", "==", props.user.uid),
        orderBy("createdAt", "desc"),
      ),
    );

    const newWarikans = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setWarikans(newWarikans);
  };

  // ページを開いたときに記録を取得
  useEffect(() => {
    getWarikans();
  }, []);

  // 割り勘の記録を保存
  const addWarikan = async () => {
    const total = Number(first);
    const peopleNumber = Number(people);

    if (
      operator === "" &&
      Number.isFinite(total) &&
      total > 0 &&
      title !== "" &&
      peopleNumber >= 1 &&
      Number.isInteger(peopleNumber)
    ) {
      await addDoc(collection(db, "warikans"), {
        uid: props.user.uid,
        userName: props.user.displayName,
        title: title,
        total: total,
        people: peopleNumber,
        perPerson: Math.ceil(total / peopleNumber),
        paid: false,
        createdAt: Date.now(),
      });

      getWarikans();
      setTitle("");
      setPeople("");
    }
  };

  // 精算済みにする
  const payWarikan = async (id) => {
    await updateDoc(doc(db, "warikans", id), {
      paid: true,
    });

    getWarikans();
  };

  // 割り勘の記録を削除
  const deleteWarikan = async (id) => {
    await deleteDoc(doc(db, "warikans", id));
    getWarikans();
  };

  return (
    <div className="warikan-page">
      <div className="warikan">
        <h1>割り勘</h1>

        <div className="calculator-layout">
          <div className="calculator">
            <div className="display">
              {first === "" ? "0" : first} {operator} {second}
            </div>

            <p className="message">{message}</p>

            <div className="buttons">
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
          </div>

          <div className="warikan-input">
            <p>飲み会の名前</p>
            <input value={title} onChange={changeTitle} />

            <p>人数</p>
            <input value={people} onChange={changePeople} />

            <div>
              <button onClick={addWarikan}>割り勘する</button>
            </div>
          </div>
        </div>

        <div className="warikan-list">
          <h2>割り勘の記録</h2>

          {warikans.length === 0 ? <p>まだ記録がありません</p> : ""}

          {warikans.map((warikan) => (
            <div
              key={warikan.id}
              className={
                warikan.paid ? "warikan-record paid" : "warikan-record"
              }
            >
              <h3>{warikan.title}</h3>
              <p>合計：{warikan.total}円</p>
              <p>人数：{warikan.people}人</p>
              <p>1人あたり：{warikan.perPerson}円</p>
              <p>{new Date(warikan.createdAt).toLocaleString("ja-JP")}</p>

              {warikan.paid === false ? (
                <button
                  className="pay-button"
                  onClick={() => payWarikan(warikan.id)}
                >
                  精算済みにする
                </button>
              ) : (
                <p>精算済み</p>
              )}

              <button
                className="delete-button"
                onClick={() => deleteWarikan(warikan.id)}
              >
                削除
              </button>
            </div>
          ))}
        </div>

        <Link className="back" to="/">
          一覧に戻る
        </Link>
      </div>
    </div>
  );
}

export default WarikanPage;

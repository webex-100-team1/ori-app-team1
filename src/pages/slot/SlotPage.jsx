import { useState } from "react";
import { Link } from "react-router";
import { addDoc, collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebase.js";
import "./SlotPage.css";

function SlotPage(props) {
  const [numbers, setNumbers] = useState([1, 2, 3]);
  const [message, setMessage] = useState("");

  // 1〜9 の整数をひとつ作る
  const randomNumber = () => {
    return Math.floor(Math.random() * 9) + 1;
  };

  // ステップ 4：実績「大当たり」を、まだ持っていなければ保存する
  const saveAchievement = async () => {
    const snapshot = await getDocs(
      query(
        collection(db, "achievements"),
        where("uid", "==", props.user.uid),
        where("name", "==", "大当たり"),
      ),
    );
    if (snapshot.empty) {
      await addDoc(collection(db, "achievements"), {
        uid: props.user.uid,
        userName: props.user.displayName,
        name: "大当たり",
        createdAt: Date.now(),
      });
    }
  };

  const spin = () => {
    const newNumbers = [randomNumber(), randomNumber(), randomNumber()];
    setNumbers(newNumbers);

    if (newNumbers[0] === newNumbers[1] && newNumbers[1] === newNumbers[2]) {
      setMessage("大当たり");
      saveAchievement();
    } else {
      setMessage("");
    }
  };

  return (
    <div className="slot-page">
      <div className="slot-machine">
        {/* 上の看板 */}
        <div className="slot-marquee">
          <span className="slot-crown">👑</span>
          <span className="slot-star">★</span>
          <h1>SLOT</h1>
          <span className="slot-star">★</span>
        </div>

        {/* 3つのリールとレバー */}
        <div className="slot-body">
          <div className="slot-numbers">
            {numbers.map((number, index) => (
              <span className="slot-number" key={index}>
                {number}
              </span>
            ))}
          </div>
          <button className="slot-button" onClick={spin}>
            回す
          </button>
        </div>

        {/* 飾りの赤いボタン */}
        <div className="slot-buttons">
          <span className="slot-deco-button"></span>
          <span className="slot-deco-button"></span>
          <span className="slot-deco-button"></span>
        </div>

        {/* 下の赤いパネル */}
        <div className="slot-panel">★ ★ ★ ★</div>
      </div>

      <p className="slot-message">{message}</p>
      <Link to="/prank">いたずら電卓に戻る</Link>
    </div>
  );
}

export default SlotPage;

import { useEffect, useState } from "react";
import { Link } from "react-router";
import { addDoc, collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebase.js";
import "./SlotPage.css";

function SlotPage(props) {
  const [numbers, setNumbers] = useState([1, 2, 3]);
  const [message, setMessage] = useState("");
  // それぞれのリールが回っているか
  const [spinning, setSpinning] = useState([false, false, false]);

  // 回っているリールだけ、0.1 秒ごとに数字をひとつ進める（9 の次は 1）
  useEffect(() => {
    if (!spinning.includes(true)) {
      return;
    }
    const id = setInterval(() => {
      setNumbers((prev) =>
        prev.map((number, index) =>
          spinning[index] ? (number % 9) + 1 : number,
        ),
      );
    }, 100);
    return () => clearInterval(id);
  }, [spinning]);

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

  // 3 つとも回し始める
  const spin = () => {
    setMessage("");
    setSpinning([true, true, true]);
  };

  // 押したボタンの上のリールを止める
  const stop = (reel) => {
    const newSpinning = spinning.map((value, index) =>
      index === reel ? false : value,
    );
    setSpinning(newSpinning);

    // 3 つとも止まって、数字がそろっていたら大当たり
    if (
      !newSpinning.includes(true) &&
      numbers[0] === numbers[1] &&
      numbers[1] === numbers[2]
    ) {
      setMessage("大当たり");
      saveAchievement();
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
          <button
            className="slot-button"
            onClick={spin}
            disabled={spinning.includes(true)}
          >
            回す
          </button>
        </div>

        {/* リールを止めるボタン */}
        <div className="slot-buttons">
          {spinning.map((isSpinning, index) => (
            <button
              className="slot-stop-button"
              key={index}
              onClick={() => stop(index)}
              disabled={!isSpinning}
            >
              止める
            </button>
          ))}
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

import "./SlotPage.css";

import { useState } from "react";

function SlotPage() {
  // ステップ 1：数字 3 つ
  const [numbers, setNumbers] = useState([1, 2, 3]);
  // ステップ 3：「大当たり」のメッセージ
  const [message, setMessage] = useState("");

  // ステップ 2：1〜9 の整数をひとつ作る
  const randomNumber = () => {
    return Math.floor(Math.random() * 9) + 1;
  };

  const spin = () => {
    const newNumbers = [randomNumber(), randomNumber(), randomNumber()];
    setNumbers(newNumbers);

    // ステップ 3：3 つそろったら「大当たり」
    if (newNumbers[0] === newNumbers[1] && newNumbers[1] === newNumbers[2]) {
      setMessage("大当たり");
    } else {
      setMessage("");
    }
  };

  return (
    <div>
      <h1>スロット</h1>
      <div>
        {numbers.map((number, index) => (
          <span key={index}>{number}</span>
        ))}
      </div>
      <button onClick={spin}>回す</button>
      <p>{message}</p>
    </div>
  );
}

export default SlotPage;

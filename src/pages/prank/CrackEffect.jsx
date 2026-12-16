import { useEffect } from "react";
import "./CrackEffect.css";

// 位置は、画面の左上を [0, 0]、右下を [100, 100] とした [横, 縦]
// ひびの中心
const CENTER = [50, 48];
// 中心のまわりの点。RIM と同じ数、同じ向き（時計回り）に並べる
const RING = [
  [38, 35],
  [47, 30],
  [57, 33],
  [66, 38],
  [64, 50],
  [67, 61],
  [56, 64],
  [46, 69],
  [37, 60],
  [33, 47],
];
// 画面のふちの点。四隅を必ず入れる
const RIM = [
  [0, 0],
  [36, 0],
  [68, 0],
  [100, 0],
  [100, 44],
  [100, 100],
  [62, 100],
  [30, 100],
  [0, 100],
  [0, 52],
];

// 点をつないで、ガラスの破片の形を作る
const PIECES = RIM.flatMap((rim, i) => {
  const next = (i + 1) % RIM.length;
  return [
    [CENTER, RING[i], RING[next]],
    [RING[i], rim, RIM[next], RING[next]],
  ];
});

const toClipPath = (points) =>
  "polygon(" + points.map(([x, y]) => x + "% " + y + "%").join(", ") + ")";

// ガラスが割れる音を、delay 秒後に鳴らす。戻り値の関数を呼ぶと止まる
const playCrackSound = (delay) => {
  const audioContext = new AudioContext();
  const start = audioContext.currentTime + delay;
  const length = audioContext.sampleRate * 0.6;
  const buffer = audioContext.createBuffer(1, length, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  // 「ザッ」という雑音を、だんだん小さくする。ところどころ強くして、破片の音にする
  for (let i = 0; i < length; i++) {
    const chip = Math.random() < 0.002 ? 3 : 1;
    data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 6 * chip;
  }
  const source = audioContext.createBufferSource();
  source.buffer = buffer;
  // 低い音を削って、ガラスらしい高い音にする
  const filter = audioContext.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = 1500;
  const gain = audioContext.createGain();
  gain.gain.value = 0.3;
  source.connect(filter).connect(gain).connect(audioContext.destination);
  source.start(start);
  return () => audioContext.close();
};

// 数字を画面いっぱいにふくらませて、画面を割る。props.number は表示する数字
function CrackEffect(props) {
  // ひびが入る 1.4 秒後に鳴らす。C を押すかページを離れると止まる
  useEffect(() => {
    // 演出を出さない設定の人には、音も鳴らさない
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    return playCrackSound(0.7);
  }, []);

  // 桁が多いほど文字を小さくして、画面に収める
  const fontSize = "min(" + 130 / props.number.length + "vw, 90vh)";

  return (
    <div className="crack" style={{ fontSize: fontSize }} aria-hidden="true">
      <div className="crack-number">{props.number}</div>

      {PIECES.map((points, i) => (
        <div
          key={i}
          className="crack-piece"
          style={{
            clipPath: toClipPath(points),
            transformOrigin: points[1][0] + "% " + points[1][1] + "%",
            // 破片ごとに、落ち始める時間と回る向きを変える
            animationDelay: "0.7s, " + (2 + (i % 5) * 0.06) + "s",
            "--turn": (i % 2 === 0 ? 1 : -1) * (6 + (i % 4) * 5) + "deg",
          }}
        >
          {props.number}
        </div>
      ))}

      <svg
        className="crack-lines"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {PIECES.map((points, i) => (
          <polygon key={i} points={points.join(" ")} />
        ))}
      </svg>
    </div>
  );
}

export default CrackEffect;

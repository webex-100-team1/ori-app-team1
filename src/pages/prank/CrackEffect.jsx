import "./CrackEffect.css";

// 位置は、画面の左上を [0, 0]、右下を [100, 100] とした [横, 縦]
// ひびの中心
const CENTER = [50, 48];
// 中心のまわりの点。RIM と同じ数、同じ向き（時計回り）に並べる
const RING = [
  [38, 35], [47, 30], [57, 33], [66, 38], [64, 50],
  [67, 61], [56, 64], [46, 69], [37, 60], [33, 47],
];
// 画面のふちの点。四隅を必ず入れる
const RIM = [
  [0, 0], [36, 0], [68, 0], [100, 0], [100, 44],
  [100, 100], [62, 100], [30, 100], [0, 100], [0, 52],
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

// 数字を画面いっぱいにふくらませて、画面を割る。props.number は表示する数字
function CrackEffect(props) {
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
            animationDelay: "1.2s, " + (1.8 + (i % 5) * 0.06) + "s",
            "--turn": (i % 2 === 0 ? 1 : -1) * (6 + (i % 4) * 5) + "deg",
          }}
        >
          {props.number}
        </div>
      ))}

      <svg className="crack-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
        {PIECES.map((points, i) => (
          <polygon key={i} points={points.join(" ")} />
        ))}
      </svg>
    </div>
  );
}

export default CrackEffect;

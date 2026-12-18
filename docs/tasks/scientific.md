# 関数電卓

ファイル：`src/pages/scientific/ScientificPage.jsx`・`src/pages/scientific/ScientificPage.css`
ブランチ：`scientific-page`

## 作るもの

PR #5 で作ってくれた関数電卓を、そのまま `/scientific` のページに移してある（見出しを「関数電卓」に、CSS のクラスの頭を `.scientific` に変えただけ）。一覧の「関数電卓」から開ける。このシートでは、ノーマル電卓とそろえる仕上げをする。

- state と関数の名前が、ノーマル電卓と同じになる
- 答えが出たあとに数字を押すと、新しい計算として始まる
- 一覧に戻るリンクがある

使うデータ：なし

計算の動き（関数・π・e・^・エラーのメッセージ）は今のままでよい。変えないこと。

## 手順

### ステップ 1：名前をノーマル電卓にそろえる

「state と関数の名前を、次のとおりに変える」

| 今の名前 | 新しい名前 |
| --- | --- |
| `a` / `setA` | `first` / `setFirst` |
| `op` / `setOp` | `operator` / `setOperator` |
| `b` / `setB` | `second` / `setSecond` |
| `pressNumber` | `pushNumber` |
| `pressOperator` | `pushOperator` |
| `pressEqual` | `calculate` |
| `pressClear` | `clear` |
| `pressDot` | `pushDot` |
| `pressSign` | `pushSign` |
| `pressFunction` | `pushFunction` |
| `pressConstant` | `pushConstant` |

`message`・`current`・`setCurrent`・`toText`・`showError` はそのままでよい。

- `12 + 3 =` で `15`、`30 sin` で `0.5`、`2 ^ 10 =` で `1024` と出れば OK
- `5 ÷ 0 =` で「0では割れません」と出れば OK

### ステップ 2：答えのあとに数字を押したら打ち直しにする

今は、`12 + 3 =` で `15` が出たあとに `5` を押すと `155` になる。ノーマル電卓と同じように直す。

「`answered` という state を作る。最初は `false`。`calculate` で答えを出したら `true` にする」

「`pushNumber` を直す。`answered` が `true` なら、押した数字を `first` に入れ直して、`answered` を `false` にする」

「`pushDot` も同じように直す。`answered` が `true` なら、`first` を `0.` にして、`answered` を `false` にする」

「`pushOperator` と `clear` では、`answered` を `false` にする」

ノーマル電卓（`src/pages/calculator/CalculatorPage.jsx`）の `answered` の使い方が見本になる。

- `12 + 3 =` のあと `5` を押すと、`5` から打ち直しになれば OK
- `12 + 3 =` のあと `× 2 =` と押すと、`30` と出れば OK
- `12 + 3 =` のあと `√` を押すと、`15` の √ になれば OK

### ステップ 3：一覧に戻るリンクを置く

「一覧（`/`）に戻るリンクを置く」

- 押すと一覧に戻れば OK
- 参考：書き方の見本「ページの移動」

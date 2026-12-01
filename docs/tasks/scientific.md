# 関数電卓

ファイル：`src/pages/scientific/ScientificPage.jsx`・`src/pages/scientific/ScientificPage.css`
ブランチ：`scientific-page`

## 作るもの

- ノーマル電卓と同じように計算できる
- 関数のボタンがある
  - 今入力している数にかける関数：`sin`・`cos`・`tan`（角度は度）・`√`・`log`・`ln`・`x²`・`1/x`・`n!`
  - 定数：`π`・`e`
  - 演算子：`^`（累乗）
  - 小数点（`.`）と符号の切り替え（`±`）
- 計算できない数のときは、表示欄の下にメッセージが出る
- 一覧に戻るリンクがある

使うデータ：なし

前に作ってくれた関数電卓のコードは、`scientific` ブランチの `src/pages/calculator/CalculatorPage.jsx` に残っている（GitHub でブランチを `scientific` に切り替えると見られる）。このシートでは、今のノーマル電卓をコピーして、そこに `scientific` ブランチの関数を持ってくる。名前はノーマル電卓に合わせる（`a` → `first`、`op` → `operator`、`b` → `second`、`press〜` → `push〜`）。

## 手順

### ステップ 1：ノーマル電卓をコピーする

「`src/pages/calculator/CalculatorPage.jsx` の中身を `ScientificPage.jsx` にコピーする。関数の名前を `ScientificPage` に、見出しを『関数電卓』に、読み込む CSS を `./ScientificPage.css` に変える」

「`CalculatorPage.css` の中身も `ScientificPage.css` にコピーする」

電卓のファイル（`src/pages/calculator/` の中）は書き換えない。

- 一覧で「関数電卓」を押すと、「関数電卓」の見出しのページに移れば OK
- `12 + 3 =` で `15`、続けて `5` を押すと `5` から打ち直しになれば OK

### ステップ 2：小数点と ± を足す

「`scientific` ブランチの `toText`・`current`・`setCurrent`・`pressDot`・`pressSign` を持ってきて、名前を `pushDot`・`pushSign` にする。中で使う `a`・`op`・`b` も今の名前に直す」

「`pushDot` と `pushSign` を直す。`answered` が `true`（答えを出した直後）なら、`pushDot` は `0.` から新しく打ち始める」

「`.` と `±` のボタンを置く」

- `1 . 5 + 1 =` で `2.5` と出れば OK
- `0.1 + 0.2 =` で `0.3` と出れば OK（`0.30000000000000004` にならない）
- `5 ±` で `-5` になれば OK

### ステップ 3：1 つの数にかける関数を足す

「`scientific` ブランチの `pressFunction` を持ってきて、名前を `pushFunction` にする。中で使う名前も今のものに直す」

「`sin`・`cos`・`tan`・`√`・`log`・`ln`・`x²`・`1/x`・`n!` のボタンを置く」

- `30 sin` で `0.5`、`9 √` で `3`、`100 log` で `2`、`5 n!` で `120` と出れば OK
- `90 tan`・`-4 √`（`4 ±` のあと `√`）・`0 log` で、それぞれメッセージが出れば OK

### ステップ 4：π・e と ^ を足す

「`scientific` ブランチの `pressConstant` を持ってきて、名前を `pushConstant` にする。`π` と `e` のボタンを置く」

「`calculate` を直す。演算子が `^` なら累乗を計算する。答えが無限大などで計算できないときは、『計算できません』のメッセージを出して、数を全部空にする」

「`^` のボタンを置く。押したときは `pushOperator` を呼ぶ」

- `π` で `3.1415926536` と出れば OK
- `2 ^ 10 =` で `1024` と出れば OK
- `10 ^ 400 =` で「計算できません」と出れば OK

### ステップ 5：見た目を整える

「関数のボタン（`sin`〜`^`）を、数字のボタンの上に 4 列で並べる。数字・演算子・関数のボタンを、色で見分けられるようにする」

- 関数のボタンが数字のボタンの上にまとまっていて、色で見分けられれば OK
- 参考：書き方の見本「CSS」

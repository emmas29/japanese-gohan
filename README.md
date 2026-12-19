# こんちゃんレシピ集（閲覧専用）

Node.js 22.13 以降で `npm ci`、`npm start` を実行すると、ローカルで確認できます。

## GitHub Pages で公開する

1. GitHub リポジトリを作り、このフォルダの中身（隠しフォルダの `.github` を含む）をリポジトリのルートに置きます。公開前に `recipes.json` の内容を確認してください。
2. リポジトリの Settings → Pages → Source で GitHub Actions を選びます。
3. `main` に push するか、Actions → Deploy recipe site → Run workflow を実行します。

閲覧者は検索・閲覧のみできます。レシピを更新する場合は、リポジトリの `recipes.json` を変更して push します。

## レシピと写真の編集

レシピの内容はすべて `recipes.json` にまとめています。各レシピの `title`、`description`（紹介文）、`ingredients`、`steps` が日本語、`en` の中が対応する英語です。英語の材料と手順は日本語と同じ順番にしてください。英語が未入力の部分には日本語が表示されます。

写真を載せる場合は、例えば `public/images/negi.jpg` を置き、そのレシピの `id` の次に以下を追加します。

```json
"image": {
  "src": "images/negi.jpg",
  "altJa": "ねぎソースの写真",
  "altEn": "Scallion sauce"
},
```

写真は料理名の下、紹介文の上に表示されます。`image` を省略すると写真なしで表示されます。ファイル名の大文字・小文字も合わせてください。既存の写真はありません。
# japanese-gohan

# こんちゃんレシピ集（閲覧専用）

Node.js 22.13 以降で `npm ci`、`npm start` を実行すると、ローカルで確認できます。

## GitHub Pages で公開する

1. GitHub リポジトリを作り、このフォルダの中身（隠しフォルダの `.github` を含む）をリポジトリのルートに置きます。公開前に `recipes.json` の内容を確認してください。
2. リポジトリの Settings → Pages → Source で GitHub Actions を選びます。
3. `main` に push するか、Actions → Deploy recipe site → Run workflow を実行します。

閲覧者は検索・閲覧のみできます。レシピを更新する場合は、リポジトリの `recipes.json` を変更して push します。
# japanese-gohan

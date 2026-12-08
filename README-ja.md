# FlexMatch Rule Visualizer: Amazon GameLift FlexMatchのマッチメイキングルールを可視化するツール

> [!TIP]
> **▶ 今すぐ試す: [FlexMatch Rule Visualizer](https://aws-samples.github.io/sample-visualization-of-flexmatch-rule/)**。インストール不要で、ブラウザで動きます。
このアプリは Amazon GameLift FlexMatch のマッチメイキングルール作成のプロセスを簡素化し、エンジニアだけでなく、デザイナー、プロデューサーの開発を加速させるたのツールです。

![スクリーンショット](./assets/screenshot.png "スクリーンショット")


## 主な機能

- さまざまなタイプの FlexMatch ルールの可視化
- インタラクティブなルール編集と可視化
- AWS Cloudscape Design System を使用したモダンな UI

## クイックスタート

1. 以下のコマンドを実行します
   ```bash
   git clone https://github.com/<this repository>/flexmatch-visualizer.git
   cd flexmatch-visualizer
   npm install
   npm run dev
   ```

2. ブラウザで `http://localhost:5173` を開きます（ポート番号は異なる場合があります）。

## テスト
`npm test` を実行します。`src/test/fixtures/official-examples` にある FlexMatch 公式のルールセット例がすべて表示されることを確かめます。

## セキュリティ
詳細については[CONTRIBUTING](./CONTRIBUTING.md)を参照してください。

## ライセンス
このライブラリはMIT-0ライセンスの下でライセンスされています。[LICENSE](./LICENSE)ファイルを参照してください。

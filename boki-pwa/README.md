# 簿記2級カード（PWA）
AnkiMobileの基本的な操作を参考にした独自の学習アプリ。商業簿記5問、工業簿記5問のオリジナル問題。純粋なHTML/CSS/JSでAPIキー・ビルド不要。FSRSやAnki同期との互換性はありません。

## ローカル
`python3 -m http.server 8000` をこのフォルダで実行し http://localhost:8000 を開く。

## 公開
GitHubで新規リポジトリ（例 boki-flashcards）を作成し、このフォルダの中身をルートにアップロード。Vercelの New Project でそのリポジトリを Import、Framework Preset: Other、Root Directory: リポジトリのルート、Build Command: 空欄、Output Directory: デフォルト（ルート）、Environment Variables: なし、Deploy。iPhone Safariで公開URLを開き、共有→ホーム画面に追加→追加。初回はオンラインで開き、オフライン起動を確認。

## 保存
localStorageに端末ごと保存。設定でJSONバックアップの書き出し・読み込みが可能。ブラウザデータ削除で消える場合あり。複数端末間同期は未実装。更新時はsw.jsのキャッシュバージョンを上げる。

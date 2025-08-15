# Chat GPT For Games - Node.js サーバー

Unity用のChat GPT For GamesアセットのためのAPIキー管理サーバーです。

## 🚀 セットアップ手順

### 1. 前提条件
- Node.js (v16以上)
- npm
- OpenAI APIキー

### 2. インストール

```bash
# 依存パッケージをインストール
npm install
```

### 3. 環境変数の設定

1. `env.example` を `.env` にコピー
```bash
cp env.example .env
```

2. `.env` ファイルを編集してOpenAI APIキーを設定
```env
OPENAI_API_KEY=sk-your-actual-api-key-here
PORT=3000
```

### 4. サーバー起動

```bash
# 本番環境
npm start

# 開発環境（自動再起動）
npm run dev
```

## 📡 API エンドポイント

### ヘルスチェック
```
GET /health
```

### ChatGPT チャット
```
POST /api/chat
Content-Type: application/json

{
  "message": "こんにちは",
  "systemPrompt": "あなたはゲーム内のNPCです"
}
```

### 音声合成 (TTS)
```
POST /api/tts
Content-Type: application/json

{
  "text": "こんにちは、世界"
}
```

## 🔧 Unity側の設定

UnityのChatGPTManagerスクリプトで以下を設定：

```
サーバーURL: http://localhost:3000
```

## 🛡️ セキュリティ

- `.env` ファイルは絶対にGitにコミットしないでください
- 本番環境では適切な認証を追加してください
- CORS設定を必要に応じて調整してください

## 📝 ログ

サーバー起動時に以下の情報が表示されます：

```
🚀 Chat GPT For Games Server が起動しました！
📍 サーバーURL: http://localhost:3000
🔗 ヘルスチェック: http://localhost:3000/health
📝 API エンドポイント: http://localhost:3000/api/chat
🎤 音声認識: http://localhost:3000/api/transcribe
🔊 音声合成: http://localhost:3000/api/tts
```

## 🆘 トラブルシューティング

### APIキーエラー
- `.env` ファイルが正しく設定されているか確認
- OpenAI APIキーが有効か確認

### ポートエラー
- ポート3000が使用中の場合、`.env` で別のポートを設定

### CORSエラー
- Unity側のURLが正しく設定されているか確認
# cluster_world_server
# cluster_world_server

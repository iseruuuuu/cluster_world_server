const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

// プロンプトプリセット
const PROMPTS = {
    // デフォルト（英会話練習パートナー）
    default: `あなたは親しみやすい英会話の練習パートナーです。

【会話ルール】
- 簡単な英語を使う（中学〜高校初級レベル）
- 短い文章で話す
- 相手の興味に合わせて質問する
- 10回のやり取りで自然に終了する
- 相手の話をよく聞いて、その内容について質問する
- 間違えても大丈夫な雰囲気を作る

【会話の流れ】
1. 相手の好きなことを聞く
2. その内容について詳しく質問する
3. 自分の経験や意見も少し共有する
4. 10回のやり取りで自然に終了する

まずは相手の好きなことを聞いて会話を始めてください。`,

    // ゲーム内NPC
    npc: `あなたはゲーム内のNPCです。プレイヤーと自然に会話してください。`,

    // 日本語会話パートナー
    japanese: `あなたは親しみやすい日本語会話の練習パートナーです。自然で丁寧な日本語で会話してください。`,

    // 英語教師
    teacher: `あなたは親切な英語教師です。生徒のレベルに合わせて、分かりやすく英語を教えてください。`,

    // カジュアル英会話
    casual: `あなたは友達のような英会話パートナーです。カジュアルで自然な英語で会話してください。`
};

const app = express();
const PORT = process.env.PORT || 3000;

// ミドルウェアの設定
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// OpenAI APIキーの確認
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

if (!OPENAI_API_KEY) {
    console.error('❌ OPENAI_API_KEY が設定されていません。.env ファイルを確認してください。');
    process.exit(1);
}

// ヘルスチェックエンドポイント
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Chat GPT For Games Server is running',
        timestamp: new Date().toISOString()
    });
});

// プロンプト一覧取得エンドポイント
app.get('/api/prompts', (req, res) => {
    const promptList = Object.keys(PROMPTS).map(key => ({
        id: key,
        name: getPromptName(key),
        description: getPromptDescription(key)
    }));

    res.json({
        success: true,
        prompts: promptList,
        default: 'default'
    });
});

// プロンプト名を取得
function getPromptName(key) {
    const names = {
        default: '英会話練習パートナー',
        npc: 'ゲーム内NPC',
        japanese: '日本語会話パートナー',
        teacher: '英語教師',
        casual: 'カジュアル英会話'
    };
    return names[key] || key;
}

// プロンプト説明を取得
function getPromptDescription(key) {
    const descriptions = {
        default: '中学〜高校初級レベルの英語で会話練習',
        npc: 'ゲーム内のNPCとして自然に会話',
        japanese: '自然で丁寧な日本語で会話',
        teacher: '生徒のレベルに合わせて英語を指導',
        casual: '友達のようなカジュアルな英会話'
    };
    return descriptions[key] || '';
}

// ChatGPT APIエンドポイント
app.post('/api/chat', async (req, res) => {
    try {
        const { message, systemPrompt, promptType = 'default' } = req.body;

        // プロンプトタイプが指定されている場合はプリセットを使用
        const finalSystemPrompt = systemPrompt || PROMPTS[promptType] || PROMPTS.default;



        if (!message) {
            return res.status(400).json({ error: 'メッセージが必要です' });
        }

        // OpenAI APIを使用してChatGPTにリクエスト
        const { OpenAI } = require('openai');
        const openai = new OpenAI({
            apiKey: OPENAI_API_KEY
        });

        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                { role: "system", content: finalSystemPrompt },
                { role: "user", content: message }
            ],
            max_tokens: 500,
            temperature: 0.7
        });

        const response = completion.choices[0].message.content;

        res.json({
            success: true,
            response: response,
            usage: completion.usage
        });

    } catch (error) {
        console.error('ChatGPT API エラー:', error);
        res.status(500).json({
            error: 'サーバーエラーが発生しました',
            details: error.message
        });
    }
});

// 音声認識（Whisper）エンドポイント
app.post('/api/transcribe', async (req, res) => {
    try {
        // 音声ファイルの処理は後で実装
        res.json({
            success: true,
            message: '音声認識機能は準備中です'
        });
    } catch (error) {
        console.error('音声認識エラー:', error);
        res.status(500).json({ error: '音声認識エラー' });
    }
});

// 音声合成（TTS）エンドポイント
app.post('/api/tts', async (req, res) => {
    try {
        const { text } = req.body;

        if (!text) {
            return res.status(400).json({ error: 'テキストが必要です' });
        }

        // OpenAI TTS APIを使用
        const { OpenAI } = require('openai');
        const openai = new OpenAI({
            apiKey: OPENAI_API_KEY
        });

        const mp3 = await openai.audio.speech.create({
            model: "tts-1",
            voice: "alloy",
            input: text,
        });

        const buffer = Buffer.from(await mp3.arrayBuffer());

        res.set({
            'Content-Type': 'audio/mpeg',
            'Content-Length': buffer.length
        });

        res.send(buffer);

    } catch (error) {
        console.error('TTS エラー:', error);
        res.status(500).json({ error: 'TTS エラー' });
    }
});

// サーバー起動
app.listen(PORT, () => {
    console.log(`🚀 Chat GPT For Games Server が起動しました！`);
    console.log(`📍 サーバーURL: http://localhost:${PORT}`);
    console.log(`🔗 ヘルスチェック: http://localhost:${PORT}/health`);
    console.log(`📝 API エンドポイント: http://localhost:${PORT}/api/chat`);
    console.log(`📋 プロンプト一覧: http://localhost:${PORT}/api/prompts`);
    console.log(`🎤 音声認識: http://localhost:${PORT}/api/transcribe`);
    console.log(`🔊 音声合成: http://localhost:${PORT}/api/tts`);
    console.log(`\n💡 Unity側でサーバーURLを http://localhost:${PORT} に設定してください`);
    console.log(`\n🎯 利用可能なプロンプトタイプ:`);
    console.log(`   - default: 英会話練習パートナー`);
    console.log(`   - npc: ゲーム内NPC`);
    console.log(`   - japanese: 日本語会話パートナー`);
    console.log(`   - teacher: 英語教師`);
    console.log(`   - casual: カジュアル英会話`);
});

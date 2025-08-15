const http = require('http');

console.log('🧪 Chat GPT For Games サーバーテスト');
console.log('=====================================\n');

// ヘルスチェックテスト
function testHealthCheck() {
    return new Promise((resolve, reject) => {
        const req = http.get('http://localhost:3000/health', (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    const result = JSON.parse(data);
                    if (result.status === 'OK') {
                        console.log('✅ ヘルスチェック: 成功');
                        resolve(true);
                    } else {
                        console.log('❌ ヘルスチェック: 失敗');
                        reject(new Error('ヘルスチェック失敗'));
                    }
                } catch (error) {
                    console.log('❌ ヘルスチェック: JSON解析エラー');
                    reject(error);
                }
            });
        });
        
        req.on('error', (error) => {
            console.log('❌ ヘルスチェック: 接続エラー');
            reject(error);
        });
        
        req.setTimeout(5000, () => {
            console.log('❌ ヘルスチェック: タイムアウト');
            reject(new Error('タイムアウト'));
        });
    });
}

// サーバー接続テスト
function testServerConnection() {
    return new Promise((resolve, reject) => {
        const req = http.get('http://localhost:3000', (res) => {
            console.log('✅ サーバー接続: 成功');
            resolve(true);
        });
        
        req.on('error', (error) => {
            console.log('❌ サーバー接続: 失敗');
            reject(error);
        });
        
        req.setTimeout(5000, () => {
            console.log('❌ サーバー接続: タイムアウト');
            reject(new Error('タイムアウト'));
        });
    });
}

// メインテスト実行
async function runTests() {
    try {
        await testServerConnection();
        await testHealthCheck();
        
        console.log('\n🎉 すべてのテストが成功しました！');
        console.log('\n📋 次のステップ:');
        console.log('1. OpenAI APIキーを取得: https://platform.openai.com/api-keys');
        console.log('2. .env ファイルを編集してAPIキーを設定');
        console.log('3. Unity側でサーバーURLを http://localhost:3000 に設定');
        console.log('4. UnityでChat GPT For Gamesアセットをインポート');
        console.log('5. サンプルシーンでテスト');
        
    } catch (error) {
        console.log('\n❌ テストが失敗しました');
        console.log('エラー:', error.message);
        console.log('\n🔧 トラブルシューティング:');
        console.log('1. サーバーが起動しているか確認: node server.js');
        console.log('2. ポート3000が使用可能か確認');
        console.log('3. ファイアウォール設定を確認');
    }
}

runTests();

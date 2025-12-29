#!/usr/bin/env node

/**
 * Node.js Log Viewer
 * Visualizador de logs em tempo real com autenticação HTTP Basic
 * 
 * Uso: node server.js [opções]
 * 
 * Opções:
 *   --port <porta>        Porta do servidor (padrão: 8022)
 *   --log <arquivo>       Arquivo de log a monitorar (padrão: ./app.log)
 *   --user <usuário>      Usuário para autenticação (padrão: admin)
 *   --pass <senha>        Senha para autenticação (padrão: admin)
 *   --title <título>      Título da página (padrão: Log Viewer)
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

// Configurações padrão
const config = {
    port: 8022,
    logFile: './app.log',
    username: 'admin',
    password: 'admin',
    title: 'Log Viewer'
};

// Parse argumentos da linha de comando
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
    switch (args[i]) {
        case '--port':
            config.port = parseInt(args[++i]);
            break;
        case '--log':
            config.logFile = args[++i];
            break;
        case '--user':
            config.username = args[++i];
            break;
        case '--pass':
            config.password = args[++i];
            break;
        case '--title':
            config.title = args[++i];
            break;
        case '--help':
            console.log(`
Node.js Log Viewer - Visualizador de logs em tempo real

Uso: node server.js [opções]

Opções:
  --port <porta>        Porta do servidor (padrão: 8022)
  --log <arquivo>       Arquivo de log a monitorar (padrão: ./app.log)
  --user <usuário>      Usuário para autenticação (padrão: admin)
  --pass <senha>        Senha para autenticação (padrão: admin)
  --title <título>      Título da página (padrão: Log Viewer)
  --help                Exibe esta mensagem

Exemplo:
  node server.js --port 9000 --log /var/log/app.log --user admin --pass secret123

Variáveis de Ambiente (alternativa aos argumentos):
  LOG_VIEWER_PORT       Porta do servidor
  LOG_VIEWER_FILE       Arquivo de log
  LOG_VIEWER_USER       Usuário
  LOG_VIEWER_PASS       Senha
  LOG_VIEWER_TITLE      Título da página
            `);
            process.exit(0);
    }
}

// Permitir configuração via variáveis de ambiente
config.port = process.env.LOG_VIEWER_PORT || config.port;
config.logFile = process.env.LOG_VIEWER_FILE || config.logFile;
config.username = process.env.LOG_VIEWER_USER || config.username;
config.password = process.env.LOG_VIEWER_PASS || config.password;
config.title = process.env.LOG_VIEWER_TITLE || config.title;

// Função de autenticação HTTP Basic
function authenticate(req) {
    const auth = req.headers.authorization;
    if (!auth) return false;

    const [scheme, credentials] = auth.split(' ');
    if (scheme !== 'Basic') return false;

    const [username, password] = Buffer.from(credentials, 'base64').toString().split(':');
    return username === config.username && password === config.password;
}

// HTML da página
const htmlPage = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${config.title}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
            background: #1e1e1e;
            color: #d4d4d4;
            padding: 20px;
        }
        .header {
            background: #2d2d2d;
            padding: 15px 20px;
            border-radius: 8px;
            margin-bottom: 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 2px 10px rgba(0,0,0,0.3);
        }
        .header h1 {
            font-size: 20px;
            color: #4CAF50;
        }
        .header .info {
            font-size: 12px;
            color: #888;
        }
        .controls {
            background: #2d2d2d;
            padding: 15px 20px;
            border-radius: 8px;
            margin-bottom: 20px;
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
            box-shadow: 0 2px 10px rgba(0,0,0,0.3);
        }
        .controls button {
            background: #4CAF50;
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 4px;
            cursor: pointer;
            font-size: 14px;
            transition: background 0.3s;
        }
        .controls button:hover {
            background: #45a049;
        }
        .controls button.danger {
            background: #f44336;
        }
        .controls button.danger:hover {
            background: #da190b;
        }
        .controls .status {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 16px;
            background: #3d3d3d;
            border-radius: 4px;
            font-size: 14px;
        }
        .controls .status .indicator {
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: #4CAF50;
            animation: pulse 2s infinite;
        }
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
        }
        .log-container {
            background: #1e1e1e;
            border: 1px solid #3d3d3d;
            border-radius: 8px;
            padding: 20px;
            height: calc(100vh - 220px);
            overflow-y: auto;
            font-size: 13px;
            line-height: 1.6;
            box-shadow: 0 2px 10px rgba(0,0,0,0.3);
        }
        .log-container::-webkit-scrollbar {
            width: 12px;
        }
        .log-container::-webkit-scrollbar-track {
            background: #2d2d2d;
            border-radius: 8px;
        }
        .log-container::-webkit-scrollbar-thumb {
            background: #4CAF50;
            border-radius: 8px;
        }
        .log-container::-webkit-scrollbar-thumb:hover {
            background: #45a049;
        }
        .log-line {
            padding: 4px 0;
            border-bottom: 1px solid #2d2d2d;
        }
        .log-line.error {
            color: #f44336;
            font-weight: bold;
        }
        .log-line.success {
            color: #4CAF50;
        }
        .log-line.warning {
            color: #ff9800;
        }
        .log-line.info {
            color: #2196F3;
        }
        .empty-state {
            text-align: center;
            padding: 40px;
            color: #666;
        }
        @media (max-width: 768px) {
            body {
                padding: 10px;
            }
            .header {
                flex-direction: column;
                gap: 10px;
            }
            .log-container {
                height: calc(100vh - 280px);
                font-size: 11px;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>📊 ${config.title}</h1>
        <div class="info">
            <div>Arquivo: <strong>${config.logFile}</strong></div>
            <div>Porta: <strong>${config.port}</strong></div>
        </div>
    </div>
    
    <div class="controls">
        <button onclick="clearLogs()">🗑️ Limpar</button>
        <button onclick="toggleAutoScroll()" id="autoScrollBtn">⬇️ Auto-scroll: ON</button>
        <button onclick="downloadLogs()">💾 Download</button>
        <button class="danger" onclick="location.reload()">🔄 Recarregar</button>
        <div class="status">
            <div class="indicator"></div>
            <span>Conectado</span>
        </div>
    </div>
    
    <div class="log-container" id="logContainer">
        <div class="empty-state">Aguardando logs...</div>
    </div>

    <script>
        let autoScroll = true;
        const logContainer = document.getElementById('logContainer');
        const autoScrollBtn = document.getElementById('autoScrollBtn');
        
        // Conectar ao SSE
        const eventSource = new EventSource('/stream');
        
        eventSource.onmessage = function(event) {
            const line = event.data;
            
            // Remover empty state se existir
            const emptyState = logContainer.querySelector('.empty-state');
            if (emptyState) {
                emptyState.remove();
            }
            
            // Criar elemento de log
            const logLine = document.createElement('div');
            logLine.className = 'log-line';
            
            // Colorir baseado no conteúdo
            if (line.includes('ERROR') || line.includes('❌') || line.includes('erro')) {
                logLine.classList.add('error');
            } else if (line.includes('SUCCESS') || line.includes('✅') || line.includes('sucesso')) {
                logLine.classList.add('success');
            } else if (line.includes('WARNING') || line.includes('⚠️') || line.includes('aviso')) {
                logLine.classList.add('warning');
            } else if (line.includes('INFO') || line.includes('ℹ️')) {
                logLine.classList.add('info');
            }
            
            logLine.textContent = line;
            logContainer.appendChild(logLine);
            
            // Auto-scroll
            if (autoScroll) {
                logContainer.scrollTop = logContainer.scrollHeight;
            }
        };
        
        eventSource.onerror = function() {
            console.error('Erro na conexão SSE');
        };
        
        function clearLogs() {
            logContainer.innerHTML = '<div class="empty-state">Logs limpos. Aguardando novos logs...</div>';
        }
        
        function toggleAutoScroll() {
            autoScroll = !autoScroll;
            autoScrollBtn.textContent = autoScroll ? '⬇️ Auto-scroll: ON' : '⬇️ Auto-scroll: OFF';
        }
        
        function downloadLogs() {
            const logs = Array.from(logContainer.querySelectorAll('.log-line'))
                .map(line => line.textContent)
                .join('\\n');
            
            const blob = new Blob([logs], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'logs-' + new Date().toISOString() + '.txt';
            a.click();
            URL.revokeObjectURL(url);
        }
    </script>
</body>
</html>
`;

// Criar servidor HTTP
const server = http.createServer((req, res) => {
    // Verificar autenticação
    if (!authenticate(req)) {
        res.writeHead(401, {
            'WWW-Authenticate': 'Basic realm="Log Viewer"',
            'Content-Type': 'text/plain'
        });
        res.end('Autenticação necessária');
        return;
    }

    // Rota principal
    if (req.url === '/' || req.url === '/index.html') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(htmlPage);
        return;
    }

    // Rota de stream SSE
    if (req.url === '/stream') {
        res.writeHead(200, {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive'
        });

        // Verificar se o arquivo existe
        if (!fs.existsSync(config.logFile)) {
            console.warn(`⚠️  Arquivo de log não encontrado: ${config.logFile}`);
            console.warn(`⚠️  Criando arquivo vazio...`);
            fs.writeFileSync(config.logFile, '');
        }

        // Iniciar tail -f
        const tail = spawn('tail', ['-f', '-n', '50', config.logFile]);

        tail.stdout.on('data', (data) => {
            const lines = data.toString().split('\n').filter(line => line.trim());
            lines.forEach(line => {
                res.write(`data: ${line}\n\n`);
            });
        });

        tail.stderr.on('data', (data) => {
            console.error(`Erro no tail: ${data}`);
        });

        req.on('close', () => {
            tail.kill();
        });

        return;
    }

    // 404
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Não encontrado');
});

// Iniciar servidor
server.listen(config.port, () => {
    console.log('');
    console.log('╔════════════════════════════════════════════════════════════╗');
    console.log('║                   📊 LOG VIEWER INICIADO                   ║');
    console.log('╚════════════════════════════════════════════════════════════╝');
    console.log('');
    console.log(`  🌐 URL:      http://localhost:${config.port}`);
    console.log(`  📄 Arquivo:  ${path.resolve(config.logFile)}`);
    console.log(`  👤 Usuário:  ${config.username}`);
    console.log(`  🔒 Senha:    ${config.password}`);
    console.log('');
    console.log('  Pressione Ctrl+C para parar');
    console.log('');
});

// Tratamento de erros
server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ Erro: Porta ${config.port} já está em uso`);
        console.error(`   Tente usar outra porta: node server.js --port 8023`);
    } else {
        console.error(`❌ Erro ao iniciar servidor: ${err.message}`);
    }
    process.exit(1);
});

process.on('SIGINT', () => {
    console.log('\n\n👋 Encerrando Log Viewer...\n');
    process.exit(0);
});

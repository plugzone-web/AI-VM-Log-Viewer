/**
 * Exemplo de aplicação Node.js que gera logs
 * Use este arquivo para testar o Log Viewer
 * 
 * Uso:
 *   node example.js > app.log 2>&1 &
 *   node server.js --log app.log
 */

const fs = require('fs');

// Função para gerar timestamp
function timestamp() {
    return new Date().toISOString().replace('T', ' ').substring(0, 19);
}

// Função para log colorido
function log(type, message) {
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    const icon = icons[type] || 'ℹ️';
    console.log(`${timestamp()} ${icon} ${message}`);
}

// Simulação de aplicação
console.log('');
log('success', 'Aplicação iniciada');
log('info', 'Conectando ao banco de dados...');

let counter = 0;

setInterval(() => {
    counter++;
    
    // Simular diferentes tipos de logs
    const rand = Math.random();
    
    if (rand < 0.1) {
        log('error', `Erro ao processar requisição #${counter}`);
    } else if (rand < 0.3) {
        log('warning', `Cache quase cheio (${Math.floor(rand * 100)}%)`);
    } else if (rand < 0.6) {
        log('success', `Requisição #${counter} processada com sucesso`);
    } else {
        log('info', `Nova conexão recebida (#${counter})`);
    }
    
    // Simular logs normais
    if (counter % 5 === 0) {
        console.log(`${timestamp()} Status: ${counter} requisições processadas`);
    }
    
}, 2000);

// Tratamento de sinais
process.on('SIGINT', () => {
    log('warning', 'Recebido sinal de interrupção');
    log('info', 'Encerrando aplicação...');
    log('success', 'Aplicação encerrada com sucesso');
    process.exit(0);
});

process.on('uncaughtException', (err) => {
    log('error', `Exceção não capturada: ${err.message}`);
    process.exit(1);
});

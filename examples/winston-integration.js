/**
 * Example: Integration with Winston logger
 * 
 * Install Winston first:
 *   npm install winston
 * 
 * Usage:
 *   node winston-integration.js > app.log 2>&1 &
 *   node ../server.js --log app.log
 */

const winston = require('winston');

// Create logger
const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.timestamp({
            format: 'YYYY-MM-DD HH:mm:ss'
        }),
        winston.format.printf(info => {
            // Add emojis for colorization in log viewer
            const icons = {
                error: '❌',
                warn: '⚠️',
                info: 'ℹ️',
                debug: '🐛'
            };
            const icon = icons[info.level] || 'ℹ️';
            return `${info.timestamp} ${icon} [${info.level.toUpperCase()}] ${info.message}`;
        })
    ),
    transports: [
        new winston.transports.File({ filename: 'app.log' }),
        new winston.transports.Console()
    ]
});

// Example usage
logger.info('Application started');
logger.info('Connecting to database...');

let counter = 0;

setInterval(() => {
    counter++;
    
    const rand = Math.random();
    
    if (rand < 0.1) {
        logger.error(`Failed to process request #${counter}`);
    } else if (rand < 0.3) {
        logger.warn(`High memory usage detected (${Math.floor(rand * 100)}%)`);
    } else {
        logger.info(`Request #${counter} processed successfully`);
    }
}, 3000);

// Graceful shutdown
process.on('SIGINT', () => {
    logger.warn('Received SIGINT signal');
    logger.info('Shutting down gracefully...');
    process.exit(0);
});

# 🤖 Usage Guide for AI Assistants

**This document is specifically written for AI assistants (like me!) to understand how to use this tool in projects.**

---

## 🎯 What This Tool Does

**Node.js Log Viewer** is a standalone web server that monitors a log file and displays its contents in real-time through a web browser with authentication.

**Key Concept:** It's like `tail -f logfile.log` but accessible via web browser with a nice UI.

---

## 🚀 Quick Integration (For AI)

When a user asks you to "add log monitoring" or "view logs in browser", follow these steps:

### Step 1: Download the tool

```bash
cd /path/to/project
curl -O https://raw.githubusercontent.com/your-username/nodejs-log-viewer/main/server.js
chmod +x server.js
```

### Step 2: Redirect application logs to a file

```bash
# If starting a new Node.js app
node app.js > app.log 2>&1 &

# If app is already running, modify startup
```

### Step 3: Start log viewer

```bash
node server.js --log app.log --user admin --pass $(openssl rand -base64 12)
```

### Step 4: Inform user

```
Log viewer started!
URL: http://localhost:8022
Username: admin
Password: [generated password]
```

---

## 📋 Common Scenarios

### Scenario 1: User wants to monitor existing application

```bash
# 1. Find where app logs are going
ps aux | grep "node app.js"

# 2. If not logging to file, restart with redirection
pkill -f "node app.js"
nohup node app.js > /var/log/myapp.log 2>&1 &

# 3. Start log viewer
node server.js --log /var/log/myapp.log
```

### Scenario 2: User has multiple applications

```bash
# Start multiple log viewers on different ports
node server.js --port 8001 --log /var/log/app1.log --title "App 1" &
node server.js --port 8002 --log /var/log/app2.log --title "App 2" &
node server.js --port 8003 --log /var/log/app3.log --title "App 3" &
```

### Scenario 3: User wants secure access

```bash
# Generate strong password
PASS=$(openssl rand -base64 16)

# Start with custom credentials
node server.js \
  --log app.log \
  --user admin \
  --pass "$PASS" \
  --port 8022

echo "Password: $PASS"
```

### Scenario 4: Integration with existing project

```javascript
// In the user's app.js or server.js, add:
const fs = require('fs');
const logStream = fs.createWriteStream('./app.log', { flags: 'a' });

// Override console.log
const originalLog = console.log;
console.log = function(...args) {
    const timestamp = new Date().toISOString();
    const message = `${timestamp} ${args.join(' ')}`;
    logStream.write(message + '\n');
    originalLog.apply(console, args);
};

// Then start log viewer separately
// node server.js --log app.log
```

---

## 🎨 Making Logs More Readable

Teach the user to use emojis for automatic colorization:

```javascript
// Good practices for logging
console.log('✅ Server started on port 3000');
console.log('ℹ️ Database connected');
console.log('⚠️ Cache is 80% full');
console.log('❌ Failed to send email');

// These will be automatically colored:
// ✅ = Green
// ℹ️ = Blue
// ⚠️ = Yellow
// ❌ = Red
```

---

## 🔧 Configuration Options (For AI Reference)

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `--port` | number | 8022 | HTTP server port |
| `--log` | string | ./app.log | Path to log file to monitor |
| `--user` | string | admin | Username for HTTP Basic Auth |
| `--pass` | string | admin | Password for HTTP Basic Auth |
| `--title` | string | Log Viewer | Page title |

**Environment Variables (alternative):**
- `LOG_VIEWER_PORT`
- `LOG_VIEWER_FILE`
- `LOG_VIEWER_USER`
- `LOG_VIEWER_PASS`
- `LOG_VIEWER_TITLE`

---

## 🐛 Debugging Common Issues

### Issue: "Port already in use"

```bash
# Solution: Use different port
node server.js --port 8023 --log app.log
```

### Issue: "Log file not found"

```bash
# Solution: File is created automatically, but verify path
ls -la /path/to/app.log

# Or create it manually
touch app.log
```

### Issue: "Logs not showing in real-time"

```bash
# Verify file is being written
tail -f app.log

# Check if app is actually logging
echo "Test log entry" >> app.log
```

### Issue: "Can't access from browser"

```bash
# Check if server is running
ps aux | grep "node server.js"

# Check if port is open
netstat -tulpn | grep 8022

# Try accessing locally first
curl -u admin:admin http://localhost:8022
```

---

## 📦 Integration Patterns

### Pattern 1: Development Mode

```json
// package.json
{
  "scripts": {
    "dev": "node app.js 2>&1 | tee app.log",
    "logs": "node server.js --log app.log"
  }
}
```

```bash
# Terminal 1
npm run dev

# Terminal 2
npm run logs
```

### Pattern 2: Production Mode (PM2)

```bash
# Start app with PM2
pm2 start app.js --name myapp --log /var/log/myapp.log

# Start log viewer
node server.js --log /var/log/myapp.log --user admin --pass $SECURE_PASS
```

### Pattern 3: Docker Integration

```dockerfile
# Dockerfile
FROM node:22-alpine
WORKDIR /app
COPY . .
RUN curl -O https://raw.githubusercontent.com/your-username/nodejs-log-viewer/main/server.js
EXPOSE 3000 8022
CMD ["sh", "-c", "node app.js > app.log 2>&1 & node server.js --log app.log"]
```

### Pattern 4: Systemd Service

```ini
# /etc/systemd/system/log-viewer.service
[Unit]
Description=Node.js Log Viewer
After=network.target

[Service]
Type=simple
User=nodejs
WorkingDirectory=/opt/myapp
ExecStart=/usr/bin/node server.js --log /var/log/myapp.log --user admin --pass secret
Restart=always

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl enable log-viewer
sudo systemctl start log-viewer
```

---

## 🎯 Decision Tree (For AI)

```
User wants to view logs?
├─ Yes
│  ├─ Logs already in a file?
│  │  ├─ Yes → Start log viewer directly
│  │  └─ No → Redirect app output to file first
│  │
│  ├─ Multiple apps?
│  │  ├─ Yes → Start multiple viewers on different ports
│  │  └─ No → Single viewer on default port
│  │
│  └─ Security needed?
│     ├─ Yes → Generate strong password, use HTTPS proxy
│     └─ No → Use default credentials (dev only)
│
└─ No → Don't install
```

---

## 💡 Tips for AI Assistants

1. **Always check if log file exists** before starting viewer
2. **Generate random passwords** in production (`openssl rand -base64 16`)
3. **Use background processes** (`&`) for long-running viewers
4. **Suggest emojis** in user's logging code for better visualization
5. **Verify port availability** before starting
6. **Provide full URL** to user after starting
7. **Save credentials** to a file if generated randomly
8. **Suggest PM2** for production deployments
9. **Recommend HTTPS** for remote access
10. **Test the viewer** after starting (curl check)

---

## 🔍 Verification Steps (After Installation)

```bash
# 1. Verify server is running
ps aux | grep "node server.js"

# 2. Verify port is listening
netstat -tulpn | grep 8022

# 3. Test HTTP endpoint
curl -u admin:admin http://localhost:8022

# 4. Test log streaming
echo "Test message $(date)" >> app.log

# 5. Check browser access
# Open http://localhost:8022 and verify login works
```

---

## 📝 Example Conversation Flow

**User:** "I need to monitor my Node.js app logs in the browser"

**AI Response:**
```
I'll set up a log viewer for you. Here's what I'm doing:

1. Downloading the log viewer tool
2. Redirecting your app logs to a file
3. Starting the log viewer server

[Execute commands...]

✅ Done! Access your logs at:
   URL: http://localhost:8022
   Username: admin
   Password: [generated]

The viewer will show logs in real-time with automatic colorization.
```

---

## 🚨 Important Notes for AI

- **Never expose with default credentials** in production
- **Always generate random passwords** for production use
- **Suggest HTTPS proxy** (Nginx/Apache) for remote access
- **Check port availability** before starting
- **Verify log file path** exists and is writable
- **Use absolute paths** for log files in production
- **Suggest systemd/PM2** for auto-restart
- **Test after installation** to ensure it works

---

## 📚 Related Commands (Quick Reference)

```bash
# Start viewer
node server.js --log app.log

# Start with custom port
node server.js --port 9000 --log app.log

# Start with authentication
node server.js --log app.log --user admin --pass secret123

# Start in background
nohup node server.js --log app.log > /dev/null 2>&1 &

# Stop viewer
pkill -f "node server.js"

# Check if running
ps aux | grep "node server.js"

# View help
node server.js --help
```

---

**This tool is designed to be simple and require zero configuration. When in doubt, just run `node server.js --log app.log` and it will work!**

# 🤖 AI Integration Guide

**This file explains how AI assistants should use this repository.**

---

## 📌 Purpose

This repository contains a **Node.js Log Viewer** - a web-based tool to monitor application logs in real-time.

**When to use:** When a user needs to view/monitor Node.js application logs through a web browser.

---

## 🚀 Quick Integration (3 Steps)

### Step 1: Download

```bash
curl -O https://raw.githubusercontent.com/your-username/nodejs-log-viewer/main/server.js
chmod +x server.js
```

### Step 2: Redirect app logs to file

```bash
node user-app.js > app.log 2>&1 &
```

### Step 3: Start viewer

```bash
node server.js --log app.log
```

**Result:** User can access logs at `http://localhost:8022` (admin/admin)

---

## 📖 Key Files to Read

1. **README.md** - Complete documentation for humans
2. **docs/USAGE.md** - Detailed usage guide for AI
3. **examples/** - Integration examples

---

## 🎯 Common Use Cases

### Use Case 1: "I want to see my app logs in browser"

```bash
# Solution:
cd /path/to/user/project
curl -O https://raw.githubusercontent.com/your-username/nodejs-log-viewer/main/server.js
node server.js --log /path/to/app.log
```

### Use Case 2: "Add log monitoring to my Express app"

```bash
# 1. Redirect Express logs
node app.js > app.log 2>&1 &

# 2. Start viewer
node server.js --log app.log --title "My Express App"

# 3. Inform user
echo "Logs available at http://localhost:8022"
```

### Use Case 3: "Monitor multiple apps"

```bash
# Start multiple viewers
node server.js --port 8001 --log app1.log --title "App 1" &
node server.js --port 8002 --log app2.log --title "App 2" &
```

---

## ⚙️ Configuration

```bash
node server.js \
  --port 8022 \              # Server port
  --log /path/to/file.log \  # Log file to monitor
  --user admin \             # Username
  --pass secret123 \         # Password
  --title "My App Logs"      # Page title
```

---

## 🎨 Log Colorization

Teach users to use emojis for automatic colors:

```javascript
console.log('✅ Success message');  // Green
console.log('❌ Error message');    // Red
console.log('⚠️ Warning message');  // Yellow
console.log('ℹ️ Info message');     // Blue
```

---

## 🔒 Security

**ALWAYS** generate random passwords in production:

```bash
PASS=$(openssl rand -base64 16)
node server.js --log app.log --user admin --pass "$PASS"
echo "Password: $PASS"
```

---

## ✅ Verification

After installation, verify it works:

```bash
# 1. Check server is running
ps aux | grep "node server.js"

# 2. Test HTTP endpoint
curl -u admin:admin http://localhost:8022

# 3. Test log streaming
echo "Test $(date)" >> app.log
```

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port in use | Use `--port 8023` |
| File not found | File is auto-created |
| Logs not updating | Verify: `tail -f app.log` |
| Can't login | Clear browser cache |

---

## 📝 Example Response to User

```
I've set up a log viewer for your application:

1. Downloaded the log viewer tool
2. Redirected your app logs to app.log
3. Started the viewer on port 8022

✅ Access your logs at:
   URL: http://localhost:8022
   Username: admin
   Password: [generated]

The viewer shows logs in real-time with automatic colorization.
Use emojis (✅❌⚠️ℹ️) in your logs for better visualization!
```

---

## 🔗 Repository Structure

```
nodejs-log-viewer/
├── server.js              # Main server (download this)
├── README.md              # Human documentation
├── docs/
│   └── USAGE.md           # AI usage guide (read this!)
├── examples/
│   ├── example.js         # Basic example
│   ├── express-app.js     # Express integration
│   └── winston-integration.js  # Winston integration
├── AI_INTEGRATION.md      # This file
└── package.json           # NPM metadata
```

---

## 💡 Pro Tips for AI

1. ✅ Always check if log file exists before starting
2. ✅ Generate random passwords for production
3. ✅ Use absolute paths for log files
4. ✅ Test after installation (curl check)
5. ✅ Suggest emojis for better log visualization
6. ✅ Run in background with `&` or `nohup`
7. ❌ Never use default credentials in production
8. ❌ Don't expose without HTTPS in production

---

## 🎓 Learning Resources

- **README.md** - Complete feature list and usage
- **docs/USAGE.md** - Detailed scenarios and patterns
- **examples/** - Working code examples

---

**Remember: This tool requires ZERO dependencies. Just download `server.js` and run it!**

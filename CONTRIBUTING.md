# Contributing to Node.js Log Viewer

First off, thank you for considering contributing to Node.js Log Viewer! 🎉

## Code of Conduct

This project and everyone participating in it is governed by respect and professionalism. Please be kind and constructive.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples**
- **Describe the behavior you observed and what you expected**
- **Include screenshots if relevant**
- **Include your environment details** (OS, Node.js version, etc.)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Use a clear and descriptive title**
- **Provide a detailed description of the suggested enhancement**
- **Explain why this enhancement would be useful**
- **List some examples of how it would be used**

### Pull Requests

1. Fork the repo and create your branch from `main`
2. If you've added code, add tests if applicable
3. Ensure your code follows the existing style
4. Write a clear commit message
5. Create a pull request with a clear description

## Development Setup

```bash
# Clone your fork
git clone https://github.com/your-username/nodejs-log-viewer.git
cd nodejs-log-viewer

# Create a branch
git checkout -b feature/my-new-feature

# Make your changes
# ...

# Test your changes
node server.js --log test.log

# Commit
git add .
git commit -m "Add some feature"

# Push
git push origin feature/my-new-feature
```

## Style Guide

### JavaScript Style

- Use 4 spaces for indentation
- Use semicolons
- Use single quotes for strings
- Add comments for complex logic
- Keep functions small and focused

### Commit Messages

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters
- Reference issues and pull requests after the first line

Examples:
```
Add download logs feature

Fixes #123
```

## Testing

Currently, this project doesn't have automated tests. Manual testing is required:

1. Start the server with different configurations
2. Test authentication
3. Test log streaming
4. Test on different browsers
5. Test on mobile devices

## Documentation

If you add a new feature, please update:
- README.md
- docs/USAGE.md (if relevant for AI assistants)
- Add examples if applicable

## Questions?

Feel free to open an issue with the `question` label.

Thank you for contributing! 🚀

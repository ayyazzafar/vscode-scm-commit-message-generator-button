# Change Log

All notable changes to the "scm-custom-button" extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-10-09

### Added
- Initial release of SCM Custom Button extension
- Custom button in SCM title bar to run terminal commands
- Configuration option `scmCustomButton.command` to set custom command (default: "gitm")
- Configuration option `scmCustomButton.showTerminal` to control terminal visibility (default: true)
- Configuration option `scmCustomButton.terminalName` to set terminal name (default: "SCM Custom Command")
- Git repository detection to ensure button only shows when applicable
- Terminal reuse - finds existing terminal or creates new one
- Status bar feedback when command is executed
- Error handling for missing git extension or repositories
- Comprehensive README with usage examples and configuration guide

### Features
- 🎯 Quick access button in SCM view
- ⚙️ Fully configurable via VS Code settings
- 🔄 Automatic git repository detection
- 📺 Terminal visibility control
- ✨ Status bar notifications
- 🛡️ Error handling and validation

### Technical Details
- TypeScript implementation
- VS Code API 1.85.0+ compatibility
- Proper activation events for optimal performance
- Configuration change listeners
- Follows VS Code extension best practices

---

## [Unreleased]

### Planned Features
- Support for multiple git repositories in workspace
- Command palette integration
- Keybinding support
- Command history
- Pre-command and post-command hooks
- Template variables support (e.g., ${workspaceFolder})
- Multiple button configurations

---

**Note**: This extension is in active development. Feature requests and bug reports are welcome on the [GitHub repository](https://github.com/ayyazzafar/scm-custom-button).

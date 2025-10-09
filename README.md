# SCM Custom Button

A Visual Studio Code extension that adds a custom button to the Source Control Management (SCM) view to run commands and automatically insert their output into the commit message input box.

Perfect for AI-powered commit message generators like [gitm](https://github.com/ayyazzafar/ai-commit-message-generator) - just click the button and your commit message is ready!

## Features

- 🎯 **Quick Access**: Adds a button directly to the SCM title bar
- ✨ **Auto-Insert**: Automatically inserts command output into commit message box
- 📋 **Clipboard Integration**: Reads from clipboard for clean formatted output
- ⚙️ **Configurable**: Customize the command to run
- 🔄 **Git Integration**: Automatically detects git repositories and runs in workspace root
- 📊 **Progress Indicator**: Shows progress notification while command executes
- 🤖 **AI Ready**: Works perfectly with AI commit message generators

## Installation

### Extension Installation

#### From VSIX

1. Download the `.vsix` file from [Releases](https://github.com/ayyazzafar/scm-custom-button/releases)
2. Open VS Code
3. Go to Extensions view (`Cmd+Shift+X` or `Ctrl+Shift+X`)
4. Click the `...` menu at the top
5. Select "Install from VSIX..."
6. Choose the downloaded `.vsix` file

#### From Source

```bash
git clone https://github.com/ayyazzafar/scm-custom-button.git
cd scm-custom-button
npm install
npm run compile
```

Then press `F5` in VS Code to launch the Extension Development Host.

### Setting Up gitm (AI Commit Message Generator)

This extension works great with [gitm](https://github.com/ayyazzafar/ai-commit-message-generator), an AI-powered commit message generator. Here's how to set it up:

1. **Install gitm globally**:
   ```bash
   npm install -g gitm-commit
   ```

2. **Configure your OpenAI API key**:
   ```bash
   gitm config --set-key YOUR_OPENAI_API_KEY
   ```

3. **Test gitm** (optional):
   ```bash
   cd your-git-repo
   gitm
   ```
   This will generate a commit message and copy it to your clipboard.

4. **Use with this extension**:
   - The extension is pre-configured to use `gitm` by default
   - Just click the terminal icon button in VS Code's Source Control view
   - The AI-generated commit message will automatically appear in the commit input box!

For more details on gitm setup and configuration, visit: https://github.com/ayyazzafar/ai-commit-message-generator

## Usage

1. Open a project with a git repository
2. Open the Source Control view (`Ctrl+Shift+G` or `Cmd+Shift+G`)
3. Look for the terminal icon button in the SCM title bar (appears when git repo is detected)
4. Click the button to:
   - Execute your configured command (default: `gitm`) in the workspace root
   - The command generates a commit message and copies it to clipboard
   - The extension automatically reads from clipboard and inserts into the commit message box
5. Review the message and commit!

### Demo

When you click the button:
1. ⏳ "Running gitm..." notification appears
2. 🤖 AI analyzes your git diff and generates a commit message
3. ✅ Message automatically appears in the commit input box
4. 🎉 Ready to commit!

## Configuration

Access settings via `Preferences > Settings` and search for "SCM Custom Button":

### `scmCustomButton.command`

- **Type**: `string`
- **Default**: `"gitm"`
- **Description**: The terminal command to run when the button is clicked

Example:
```json
{
  "scmCustomButton.command": "gitm"
}
```

### `scmCustomButton.showTerminal`

- **Type**: `boolean`
- **Default**: `false`
- **Description**: Show the terminal with command output (for debugging)

Example:
```json
{
  "scmCustomButton.showTerminal": false
}
```

## Example Configurations

### Generate Commit Message with AI (default)

```json
{
  "scmCustomButton.command": "gitm"
}
```

### Use a custom script to generate commit message

```json
{
  "scmCustomButton.command": "node scripts/generate-commit-msg.js"
}
```

### Use conventional commits helper

```json
{
  "scmCustomButton.command": "npx commitizen --help | head -n 5"
}
```

## Requirements

- VS Code version 1.85.0 or higher
- Git extension enabled
- A git repository in your workspace
- (Optional) [gitm](https://github.com/ayyazzafar/ai-commit-message-generator) installed for AI-powered commit messages

## Known Issues

- The button only appears when a git repository is detected
- If you have multiple git repositories, the command runs in the first repository's context

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Development

### Setup

```bash
npm install
npm run compile
```

### Testing

Press `F5` in VS Code to launch the Extension Development Host with the extension loaded.

### Building

```bash
npm run compile
```

### Packaging

```bash
npm install -g @vscode/vsce
npm run package
```

This will create a `.vsix` file that can be installed in VS Code.

## Release Notes

See [CHANGELOG.md](CHANGELOG.md) for detailed release notes.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**Ayyaz Zafar**

## Acknowledgments

- Inspired by the need for quick access to custom git commands
- Built with the VS Code Extension API
- Works seamlessly with [gitm AI Commit Message Generator](https://github.com/ayyazzafar/ai-commit-message-generator)

## Related Projects

- **[gitm - AI Commit Message Generator](https://github.com/ayyazzafar/ai-commit-message-generator)**: The perfect companion CLI tool that generates intelligent commit messages using AI

---

**Enjoy!** 🚀

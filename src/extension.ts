import * as vscode from 'vscode';

/**
 * This method is called when the extension is activated.
 * The extension is activated the very first time the command is executed.
 */
export function activate(context: vscode.ExtensionContext) {
    console.log('SCM Custom Button extension is now active');

    // Register the command that will be executed when the button is clicked
    const disposable = vscode.commands.registerCommand('scmCustomButton.runCommand', async () => {
        try {
            // Get configuration settings
            const config = vscode.workspace.getConfiguration('scmCustomButton');
            const command = config.get<string>('command', 'gitm');
            const showTerminal = config.get<boolean>('showTerminal', true);
            const terminalName = config.get<string>('terminalName', 'SCM Custom Command');

            // Check if we're in a git repository
            const gitExtension = vscode.extensions.getExtension('vscode.git');
            if (!gitExtension) {
                vscode.window.showErrorMessage('Git extension is not available');
                return;
            }

            const git = gitExtension.exports.getAPI(1);
            if (git.repositories.length === 0) {
                vscode.window.showWarningMessage('No git repository found in workspace');
                return;
            }

            // Get the active repository path
            const repository = git.repositories[0];
            const workspaceFolder = repository.rootUri.fsPath;

            // Find or create terminal
            let terminal = vscode.window.terminals.find(t => t.name === terminalName);

            if (!terminal) {
                terminal = vscode.window.createTerminal({
                    name: terminalName,
                    cwd: workspaceFolder
                });
            }

            // Show terminal if configured
            if (showTerminal) {
                terminal.show(true); // true = preserve focus on editor
            }

            // Send command to terminal
            terminal.sendText(command);

            // Show success message
            vscode.window.setStatusBarMessage(`$(check) Running: ${command}`, 3000);
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            vscode.window.showErrorMessage(`Failed to run command: ${errorMessage}`);
            console.error('SCM Custom Button error:', error);
        }
    });

    context.subscriptions.push(disposable);

    // Register configuration change listener
    context.subscriptions.push(
        vscode.workspace.onDidChangeConfiguration(e => {
            if (e.affectsConfiguration('scmCustomButton')) {
                console.log('SCM Custom Button configuration changed');
            }
        })
    );
}

/**
 * This method is called when the extension is deactivated.
 */
export function deactivate() {
    console.log('SCM Custom Button extension is now deactivated');
}

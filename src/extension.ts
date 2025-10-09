import * as vscode from 'vscode';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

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
            const showTerminal = config.get<boolean>('showTerminal', false);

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

            // Get the active repository
            const repository = git.repositories[0];
            const workspaceFolder = repository.rootUri.fsPath;

            // Show progress indicator
            await vscode.window.withProgress({
                location: vscode.ProgressLocation.Notification,
                title: `Running ${command}...`,
                cancellable: false
            }, async () => {
                try {
                    // Execute the command in the workspace folder (it will copy to clipboard)
                    await execAsync(command, {
                        cwd: workspaceFolder,
                        maxBuffer: 1024 * 1024 // 1MB buffer
                    });

                    // Wait a brief moment for the command to finish copying to clipboard
                    await new Promise(resolve => setTimeout(resolve, 100));

                    // Read the commit message from clipboard (where gitm puts it)
                    const clipboardContent = await vscode.env.clipboard.readText();

                    if (!clipboardContent || clipboardContent.trim() === '') {
                        vscode.window.showWarningMessage('Command executed but clipboard is empty');
                        return;
                    }

                    // Set the clipboard content to the SCM input box
                    repository.inputBox.value = clipboardContent.trim();

                    // Show success message
                    vscode.window.showInformationMessage(`✓ Commit message inserted from clipboard`);

                    // Optionally show terminal with the command if configured
                    if (showTerminal) {
                        const terminal = vscode.window.createTerminal({
                            name: 'SCM Command Output',
                            cwd: workspaceFolder
                        });
                        terminal.show();
                        terminal.sendText(command);
                    }

                } catch (execError: any) {
                    // Handle command execution errors
                    const errorMsg = execError.message || 'Unknown error';
                    vscode.window.showErrorMessage(`Failed to execute ${command}: ${errorMsg}`);
                    console.error('Command execution error:', execError);

                    // Show the error output if available
                    if (execError.stderr) {
                        console.error('stderr:', execError.stderr);
                    }
                }
            });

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

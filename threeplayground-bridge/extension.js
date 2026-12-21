// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
const vscode = require('vscode');
const http = require('http')
const fs = require('node:fs/promises');
const path = require('node:path');
// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
let server;
/**
 * @param {vscode.ExtensionContext} context
 */

function activate(context) {

	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	vscode.window.showInformationMessage('Congratulations, your extension "threeplayground-bridge" is now active!');

	// The command has been defined in the package.json file
	// Now provide the implementation of the command with  registerCommand
	// The commandId parameter must match the command field in package.json
	const disposable = vscode.commands.registerCommand('threeplayground-bridge.startListening', function () {
		// The code you place here will be executed every time your command is executed
		if(server){
			vscode.window.showInformationMessage('Listener is already running');
			return
		}
		server = http.createServer((req,res)=>{
			if(req.method !== "POST" || req.url !== "/scene"){
				res.writeHead(404)
				res.end('use POST on /scene')

			}
			console.log(req)
			let body='';
			req.on('data',(chunk)=>{
				body += chunk.toString()
				if(body.length > 1000000){
					res.writeHead(413)
					res.end('scene is too large')
					res.destroy()

				}
			})
			req.on('end',async ()=>{
				const folder = vscode.workspace.workspaceFolders?.[0];
				if(!folder){
					return
				}

				const filePath = path.join(folder.uri.fsPath, 'scene.js');
				await fs.writeFile(filePath, body, 'utf8');
				// try {
				// } catch (error) {
					
				// }
			})
		})
		server.on('error',(err)=>{
			vscode.window.showErrorMessage('Error: ' + (err.message))
			server = undefined
		})
		server.listen(43127,'127.0.0.1',()=>{
			vscode.window.showInformationMessage('Listening on port 43127');
		})

		// Display a message box to the user
		vscode.window.showInformationMessage('Hello World from ThreePlayGroundBridge!');
	});

	context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
function deactivate() {}

module.exports = {
	activate,
	deactivate
}

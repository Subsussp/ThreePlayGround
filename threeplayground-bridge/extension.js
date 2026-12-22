// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
const vscode = require('vscode');
const http = require('http')
const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('crypto')
// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
let bridgeStatus;
let connectionToken;
let server;
/**
 * @param {vscode.ExtensionContext} context
 */

async function activate(context) {
	connectionToken = await context.secrets.get('bridgeToken')
	if(!connectionToken){
		connectionToken = crypto.randomUUID()
		await context.secrets.store('bridgeToken',connectionToken)
	}

	bridgeStatus = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right,100)
	bridgeStatus.text = "$(debug-start) Bridge"
	bridgeStatus.tooltip = "Start ThreePlayGround Bridge"
	bridgeStatus.command = "threeplayground-bridge.toggleBridge"
	bridgeStatus.show()
	const toggleCommand = vscode.commands.registerCommand("threeplayground-bridge.toggleBridge",()=>{
		const command = server?.listening ? "threeplayground-bridge.stopListening": "threeplayground-bridge.startListening"
		return vscode.commands.executeCommand(command)
	})
	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	context.subscriptions.push(bridgeStatus,toggleCommand);
	vscode.window.showInformationMessage('"threeplayground-bridge" is now active!');
	// The command has been defined in the package.json file
	// Now provide the implementation of the command with  registerCommand
	// The commandId parameter must match the command field in package.json
	const start = vscode.commands.registerCommand('threeplayground-bridge.startListening', function () {
		// The code you place here will be executed every time your command is executed
		if(server){
			vscode.window.showInformationMessage('Listener is already running');
			return
		}
		server = http.createServer((req,res)=>{
			const corsHeaders = {
			'Access-Control-Allow-Origin': '*',
			'Access-Control-Allow-Methods': 'POST, OPTIONS',
			'Access-Control-Allow-Headers': 'Content-Type, Authorization',
			'Vary': 'Origin'
			};

			if(req.method === "OPTIONS"){
				res.writeHead(204,corsHeaders)
				res.end()
				return;
			}
			if(req.method !== "POST" || req.url !== "/scene"){
				res.writeHead(404,corsHeaders)
				res.end('Use POST on /scene')
			}
			if(req.headers.authorization !== `Bearer ${connectionToken}`){
				res.writeHead(401,corsHeaders)
				req.end('Missing or invalid bridge token')
				return;
			}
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
					vscode.window.showInformationMessage('Open the project folder');
					return
				}

				const filePath = path.join(folder.uri.fsPath, 'scene.js');
				await fs.writeFile(filePath, body, 'utf8');
				res.writeHead(200,corsHeaders)
				res.end('Done')
			})
		})
		server.on('error',(err)=>{
			vscode.window.showErrorMessage('Error: ' + (err.message))
			server = undefined
		})
		server.listen(43127,'127.0.0.1',()=>{
			bridgeStatus.text = '$(debug-stop) Bridge';
			bridgeStatus.tooltip = 'Stop ThreePlayGround Bridge';
			vscode.window.showInformationMessage('Listening on port 43127');
			vscode.window.showInformationMessage(
				`Your saved token is: ${connectionToken}`
			);
		})

	});
	const stop = vscode.commands.registerCommand('threeplayground-bridge.stopListening', function () {
		if(!server){
			vscode.window.showInformationMessage('Server is already not running');
			return
		}
		const currentServer = server
		server = undefined;
		currentServer.close((error)=>{
			if(error){
				vscode.window.showInformationMessage(`Could not stop listener: ${error.message}`);
				return
			}
			vscode.window.showInformationMessage('Server stopped');
			bridgeStatus.text = '$(debug-start) Bridge';
			bridgeStatus.tooltip = 'Start ThreePlayGround Bridge';
		})
	})


	context.subscriptions.push(start,stop);
}

// This method is called when your extension is deactivated
function deactivate() {
	server?.close()
	server = undefined
}

module.exports = {
	activate,
	deactivate
}

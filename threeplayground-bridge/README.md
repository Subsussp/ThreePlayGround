# ThreePlayGround Bridge

A VS Code extension that starts a local listener for scene data from ThreePlayGround. It writes received request bodies into the first folder open in VS Code.

## Features

- Start the local listener from the VS Code Command Palette by running `threeplayground-bridge.startListening`.
- Listen on `127.0.0.1:43127`, so the listener is reachable only from the same computer.
- Accept scene data at `POST /scene`.
- Create a `scenes` folder in the open workspace if needed, then save the received request body as `scenes/scene.txt`.

The listener expects the request body to contain the scene data. It currently saves that body as text; it does not convert the scene into a Three.js project or JavaScript file.

## How to use

1. Open the project folder where you want the scene saved in VS Code.
2. Open the Command Palette.
3. Run `threeplayground-bridge.startListening`.
4. Send a `POST` request to `http://127.0.0.1:43127/scene`.

The extension shows a message when it starts listening. If no workspace folder is open, the current code does not save the received data.

## Requirements

- VS Code compatible with the version specified in `package.json`.
- No additional npm packages are required for the listener; it uses Node.js modules included with VS Code.

## Extension Settings

This extension does not currently add any VS Code settings.

## Known Issues

- The current listener does not send a success response after saving a scene. A sender that waits for the HTTP response, such as browser `fetch`, may keep waiting.
- The listener does not handle browser CORS preflight requests. A browser may block a website from sending the scene until CORS support is added.
- The listener accepts requests from local programs without authentication. Only use it on a computer and network you trust.
- The request body is saved as `scenes/scene.txt`, even if it contains JSON.

## Release Notes

### 0.0.1

Initial development version. Starts a local listener and writes received request bodies into the open VS Code workspace.
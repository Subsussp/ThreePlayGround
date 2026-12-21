# ThreePlayGround Bridge

ThreePlayGround Bridge is a VS Code extension that receives scene data from a local ThreePlayGround editor connection and saves it into your open project.

## Features

- Start the local scene listener from the Command Palette.
- Stop the listener from the Command Palette.
- Use the **Bridge** status bar button to toggle the listener.
- Receive `POST` requests at `http://127.0.0.1:43127/scene`.
- Save the request body as `scene.js` in the first workspace folder open in VS Code.

The extension saves the request body as text. It does not currently convert the data into JavaScript or build a Three.js scene file.

## How to use

1. Open the project folder where you want to save the scene in VS Code.
2. Start the listener with **Start bridge** in the Command Palette, or use the **Bridge** status bar button.
3. Send a `POST` request with the scene data to `http://127.0.0.1:43127/scene`.
4. The extension writes the request body to `scene.js` in the open workspace.
5. Stop the listener with **Stop bridge** or click the status bar button again.

## Requirements

- VS Code version compatible with the `engines.vscode` value in `package.json`.
- No extra packages are needed for the local HTTP listener. It uses built-in Node.js modules.

## Extension Settings

This extension does not currently add any VS Code settings.

## Known Issues

- The listener requires a workspace folder to be open.
- The status bar icon may not accurately show the listener state when starting the listener from the Command Palette.
- Browser requests may be blocked because the listener does not currently handle CORS preflight requests.
- The listener accepts requests from local programs without authentication. It only binds to `127.0.0.1`.

## Release Notes

### 0.0.3

Added a status bar button to toggle the local listener, along with start and stop commands.
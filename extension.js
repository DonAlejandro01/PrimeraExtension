const vscode = require('vscode');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
    Mensaje(context);
    PestañaNueva(context);
    BarraTiempo(context);
}

function Mensaje(context) {

    const disposable = vscode.commands.registerCommand(
        'helloworld-extension.helloWorld',
        () => {
            vscode.window.showInformationMessage(
                'Hola Alejandro! esto esta en la función helloWorld'
            );
        }
    );

    context.subscriptions.push(disposable);
}

function PestañaNueva(context) {

    const disposable = vscode.commands.registerCommand('pantalla-extension.viewWebview',()=>{
        const panel = vscode.window.createWebviewPanel(
            'Extension Pantalla',
            'Pantalla de WebView',
            vscode.ViewColumn.Four,
            {
                enableScripts:true
            }
        );
        panel.webview.html =  ` 
        <DOCTYPE html>
        <html lang="en">
        <body>
        <h1>
        Alejandro, es una prueba de la funcion viewWebview, que muestra un WebView en la columna dos de VSCode
        </h1>
        </body>
        `
    })
}

//Crear una función para mostrar el tiempo actual en TreeView

function BarraTiempo(context) {

    const disposable = vscode.commands.registerCommand(
        'Tiempo-extension.showTime',
        () => {

            const item = vscode.window.createStatusBarItem();

            item.show();

            let seconds = 0;

            const interval = setInterval(() => {

                const min = Math.floor(seconds / 60);
                const sec = seconds % 60;

                item.text =
                    `$(clock) ${min}:${sec
                        .toString()
                        .padStart(2, '0')}`;

                seconds++;

            }, 1000);

            context.subscriptions.push({
                dispose: () => clearInterval(interval)
            });
        }
    );

    context.subscriptions.push(disposable);
}


function deactivate() {}

module.exports = {
    activate,
    deactivate
};
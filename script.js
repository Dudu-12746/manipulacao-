const editorHTML = document.getElementById("editorHTML");
const editorCSS = document.getElementById("editorCSS");
const editorJS = document.getElementById("editorJS");

const preview = document.getElementById("preview");
const btnExecutar = document.getElementById("btnExecutar");
const btnExecutar2 = document.getElementById("btnExecutar2");
const btnResetar = document.getElementById("btnResetar");
const statusExecucao = document.getElementById("statusExecucao");
const statusPreview = document.getElementById("statusPreview");

const htmlInicial = editorHTML.value;
const cssInicial = editorCSS.value;
const jsInicial = editorJS.value;

function executarCodigo() {
  const html = editorHTML.value;
  const css = editorCSS.value;
  const javascript = editorJS.value;

  // O JavaScript digitado pelo usuário será executado dentro do iframe.
  // O CSS e o HTML também ficam isolados no preview.
  const documento = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
${css}
</style>
</head>
<body>
${html}

<script>
try {
  ${javascript}
} catch (erro) {
  const aviso = document.createElement("div");
  aviso.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;padding:12px;background:#fee2e2;color:#991b1b;border:1px solid #fecaca;border-radius:8px;font-family:Arial,sans-serif;z-index:99999;";
  aviso.textContent = "Erro no JavaScript: " + erro.message;
  document.body.appendChild(aviso);
  console.error(erro);
}
<\/script>
</body>
</html>`;

  preview.srcdoc = documento;
  statusExecucao.textContent = "Código executado com sucesso.";
  statusExecucao.style.color = "#16a34a";
  statusPreview.textContent = "Preview atualizado";
}

function restaurar() {
  editorHTML.value = htmlInicial;
  editorCSS.value = cssInicial;
  editorJS.value = jsInicial;
  executarCodigo();
  statusExecucao.textContent = "Exemplos restaurados.";
}

btnExecutar.addEventListener("click", executarCodigo);
btnExecutar2.addEventListener("click", executarCodigo);
btnResetar.addEventListener("click", restaurar);

// Atalho: Ctrl + Enter executa o código.
document.addEventListener("keydown", function(evento) {
  if (evento.ctrlKey && evento.key === "Enter") {
    executarCodigo();
  }
});

// Executa automaticamente quando o site abre.
window.addEventListener("load", executarCodigo);

const form = document.querySelector('form');
const id = new URLSearchParams(location.search).get('produto');
if (/^[012]$/.test(id)) form.elements.produto.selectedIndex = Number(id) + 1;

form.addEventListener('submit', event => {
  event.preventDefault();
  const { nome, email, produto, mensagem } = Object.fromEntries(new FormData(form));
  const body = [nome, email, produto, '', mensagem].join('\r\n');
  location.href = 'mailto:contato@mz3graficas.com.br?subject=' +
    encodeURIComponent('Orçamento MZ3 - ' + produto) + '&body=' + encodeURIComponent(body);
});

const clienteForm = document.getElementById('clienteForm');
const mensagem = document.getElementById('mensagem');

clienteForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const cliente = {
    nome: document.getElementById('nome').value,
    email: document.getElementById('email').value,
    telefone: document.getElementById('telefone').value,
    cidade: document.getElementById('cidade').value,
    estado: document.getElementById('estado').value.toUpperCase()
  };

  try {
    const resposta = await fetch('/api/clientes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(cliente)
    });

    const dados = await resposta.json();

    mensagem.textContent = dados.mensagem;

    if (resposta.ok) {
      mensagem.className = 'sucesso';
      clienteForm.reset();
    } else {
      mensagem.className = 'erro';
    }
  } catch (error) {
    console.error('Erro na requisição:', error);

    mensagem.textContent = 'Não foi possível conectar ao servidor.';
    mensagem.className = 'erro';
  }
});
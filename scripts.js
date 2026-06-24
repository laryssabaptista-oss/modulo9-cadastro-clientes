const url = "https://crudcrud.com/api/3e1d15e42bea4b12bbfe69bdf5ed993d/clientes";

const formulario = document.getElementById("form-cliente");
const listaClientes = document.getElementById("lista-clientes");

async function listarClientes() {
  try {
    const resposta = await fetch(url);
    const clientes = await resposta.json();

    listaClientes.innerHTML = "";

    clientes.forEach((cliente) => {
      const item = document.createElement("li");

      item.innerHTML = `
        <div class="cliente-info">
          <strong>${cliente.nome}</strong>
          <span>${cliente.email}</span>
        </div>

        <button class="botao-excluir" onclick="excluirCliente('${cliente._id}')">
          Excluir
        </button>
      `;

      listaClientes.appendChild(item);
    });
  } catch (erro) {
    console.log("Erro ao listar clientes:", erro);
  }
}

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  const cliente = {
    nome: nome,
    email: email
  };

  try {
    await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(cliente)
    });

    formulario.reset();
    listarClientes();

  } catch (erro) {
    console.log("Erro ao cadastrar cliente:", erro);
  }
});

async function excluirCliente(id) {
  try {
    await fetch(`${url}/${id}`, {
      method: "DELETE"
    });

    listarClientes();

  } catch (erro) {
    console.log("Erro ao excluir cliente:", erro);
  }
}

listarClientes();
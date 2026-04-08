let idEditando = null;

document
  .getElementById("formDesejos")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const descricao = document.getElementById("descricao").value;

    if (nome.trim() === "" || descricao.trim() === "") {
      alert("Coloque algo nos campos!");
      return;
    }
    try {
      const resposta = await fetch("https://api-desejos.onrender.com/salvar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nome: nome, descricao: descricao }),
      });

      if (resposta.ok) {
        alert("Desejo salvo");
        document.getElementById("formDesejos").reset();

        idEditando = null;
        document.querySelector("button[type='submit']").textContent =
          "Salvar desejo";
        carregarDesejos();
      } else {
        alert("Erro ao salvar");
      }
    } catch (e) {
      console.error(e);
      alert("Erro na comunicacao do servidor");
    }
  });

async function carregarDesejos() {
  const divLista = document.getElementById("listaDesejos");
  divLista.innerHTML = "Carregando...";

  try {
    const resposta = await fetch("https://api-desejos.onrender.com");
    const dados = await resposta.json();

    divLista.innerHTML = "";

    if (!dados || Object.keys(dados).length === 0) {
      divLista.innerHTML = "<p>Nenhum desejo salvo ainda.</p>";
      return;
    }

    for (const [id, desejo] of Object.entries(dados)) {
      const divDesejo = document.createElement("div");
      divDesejo.style.border = "1px solid #ccc";
      divDesejo.style.padding = "10px";
      divDesejo.style.margin = "10px 0";
      divDesejo.style.borderRadius = "5px";
      divDesejo.innerHTML = `
        <h3>${desejo.nome}</h3>
        <p>${desejo.descricao}</p>
        `;
      const btnEditar = document.createElement("button");
      btnEditar.textContent = "Editar";
      btnEditar.style.marginRight = "10px";
      btnEditar.onclick = () => editarDesejo(id);

      const btnDeletar = document.createElement("button");
      btnDeletar.textContent = "Excluir";
      btnDeletar.onclick = () => deletarDesejo(id);

      divDesejo.appendChild(btnEditar);
      divDesejo.appendChild(btnDeletar);

      divLista.appendChild(divDesejo);
    }
  } catch (e) {
    console.error(e);
    divLista.innerHTML = "<p>Erro ao carregar a lista de desejos.</p>";
  }
}

async function deletarDesejo(id) {
  const confirmar = confirm("Tem certeza que quer excluir esse desejo?");

  if (!confirmar) {
    return;
  }

  try {
    const resposta = await fetch(
      `https://api-desejos.onrender.com/deletar/${id}`,
      {
        method: "DELETE",
      }
    );

    if (resposta.ok) {
      alert("Desejo excluido com sucesso");
      carregarDesejos();
    } else {
      alert("Erro ao excluir o desejo");
    }
  } catch (e) {
    console.error(e);
    alert("Erro na comicacao do servidor");
  }
}
async function editarDesejo(id) {
  let novoNome = prompt("Coloque o novo nome:");
  let novaDescricao = prompt("Coloque a nova descricao:");

  if (
    novoNome === null ||
    novaDescricao === null ||
    novoNome.trim() === "" ||
    novaDescricao.trim() === ""
  ) {
    alert("Coloque algo nos campos!");
    return;
  }

  idEditando = id;
  try {
    const resposta = await fetch("https://api-desejos.onrender.com/atualizar", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: id,
        nome: novoNome,
        descricao: novaDescricao,
      }),
    });

    if (resposta.ok) {
      alert("Desejo atualizado");
      carregarDesejos();
    } else {
      alert("Erro ao atualizar o desejo");
    }
  } catch (e) {
    console.error(e);
    alert("Erro comunicacao com servidor");
  }
}

carregarDesejos();

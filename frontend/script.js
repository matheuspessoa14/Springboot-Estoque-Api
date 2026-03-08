const apiProdutos = "http://localhost:8080/produtos";
const apiCategorias = "http://localhost:8080/categorias";

const categoriaForm = document.getElementById("categoriaForm");
const produtoForm = document.getElementById("produtoForm");

const mensagemCategoria = document.getElementById("mensagemCategoria");
const mensagemProduto = document.getElementById("mensagemProduto");

const tabelaProdutos = document.getElementById("tabelaProdutos");
const selectCategoria = document.getElementById("categoriaId");

const totalProdutos = document.getElementById("totalProdutos");
const totalEstoque = document.getElementById("totalEstoque");
const totalCategorias = document.getElementById("totalCategorias");

const btnAtualizar = document.getElementById("btnAtualizar");
const btnCancelarEdicao = document.getElementById("btnCancelarEdicao");
const tituloFormularioProduto = document.getElementById(
  "tituloFormularioProduto",
);
const btnSalvarProduto = document.getElementById("btnSalvarProduto");

const inputProdutoId = document.getElementById("produtoId");
const inputNome = document.getElementById("nome");
const inputPreco = document.getElementById("preco");
const inputQuantidade = document.getElementById("quantidade");

function mostrarMensagem(elemento, texto, cor) {
  elemento.textContent = texto;
  elemento.style.color = cor;
}

function limparFormularioProduto() {
  produtoForm.reset();
  inputProdutoId.value = "";
  tituloFormularioProduto.textContent = "➕ Cadastrar Produto";
  btnSalvarProduto.textContent = "Cadastrar Produto";
  btnCancelarEdicao.classList.add("oculto");
}

function preencherFormularioParaEdicao(produto) {
  inputProdutoId.value = produto.id;
  inputNome.value = produto.nome;
  inputPreco.value = produto.preco;
  inputQuantidade.value = produto.quantidade;
  selectCategoria.value = produto.categoriaId;

  tituloFormularioProduto.textContent = "✏️ Editar Produto";
  btnSalvarProduto.textContent = "Salvar Alterações";
  btnCancelarEdicao.classList.remove("oculto");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

async function carregarCategorias() {
  try {
    const resposta = await fetch(apiCategorias);

    if (!resposta.ok) {
      throw new Error("Falha ao carregar categorias.");
    }

    const categorias = await resposta.json();

    totalCategorias.textContent = categorias.length;

    selectCategoria.innerHTML = `<option value="">Selecione uma categoria</option>`;

    categorias.forEach((categoria) => {
      const option = document.createElement("option");
      option.value = categoria.id;
      option.textContent = categoria.nome;
      selectCategoria.appendChild(option);
    });
  } catch (error) {
    console.error("Erro ao carregar categorias:", error);
    mostrarMensagem(mensagemCategoria, "Erro ao carregar categorias.", "red");
  }
}

async function listarProdutos() {
  try {
    const resposta = await fetch(apiProdutos);

    if (!resposta.ok) {
      throw new Error("Falha ao carregar produtos.");
    }

    const produtos = await resposta.json();

    tabelaProdutos.innerHTML = "";

    if (produtos.length === 0) {
      tabelaProdutos.innerHTML = `
        <tr>
          <td colspan="6">Nenhum produto cadastrado.</td>
        </tr>
      `;
    }

    let somaEstoque = 0;

    produtos.forEach((produto) => {
      somaEstoque += Number(produto.quantidade);

      const linha = `
        <tr>
          <td>${produto.id}</td>
          <td>${produto.nome}</td>
          <td>${Number(produto.preco).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td>
          <td>${produto.quantidade}</td>
          <td>${produto.categoriaNome ?? ""}</td>
          <td>
            <button type="button" class="btn-editar" onclick="editarProduto(${produto.id})">Editar</button>
            <button type="button" class="btn-excluir" onclick="excluirProduto(${produto.id})">Excluir</button>
          </td>
        </tr>
      `;

      tabelaProdutos.innerHTML += linha;
    });

    totalProdutos.textContent = produtos.length;
    totalEstoque.textContent = somaEstoque;
  } catch (error) {
    console.error("Erro ao listar produtos:", error);
    tabelaProdutos.innerHTML = `
      <tr>
        <td colspan="6">Erro ao carregar produtos.</td>
      </tr>
    `;
    mostrarMensagem(mensagemProduto, "Erro ao carregar produtos.", "red");
  }
}

categoriaForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const nomeCategoria = document.getElementById("nomeCategoria").value.trim();

  if (!nomeCategoria) {
    mostrarMensagem(mensagemCategoria, "Informe o nome da categoria.", "red");
    return;
  }

  try {
    const resposta = await fetch(apiCategorias, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nome: nomeCategoria,
      }),
    });

    if (!resposta.ok) {
      const erro = await resposta.text();
      throw new Error(erro || "Erro ao cadastrar categoria.");
    }

    mostrarMensagem(
      mensagemCategoria,
      "Categoria cadastrada com sucesso!",
      "green",
    );

    categoriaForm.reset();
    await carregarCategorias();
  } catch (error) {
    console.error("Erro ao cadastrar categoria:", error);
    mostrarMensagem(mensagemCategoria, "Erro: " + error.message, "red");
  }
});

produtoForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const id = inputProdutoId.value;
  const nome = inputNome.value.trim();
  const preco = parseFloat(inputPreco.value);
  const quantidade = parseInt(inputQuantidade.value);
  const categoriaId = parseInt(selectCategoria.value);

  if (!nome || isNaN(preco) || isNaN(quantidade) || isNaN(categoriaId)) {
    mostrarMensagem(
      mensagemProduto,
      "Preencha todos os campos corretamente.",
      "red",
    );
    return;
  }

  const produto = {
    nome,
    preco,
    quantidade,
    categoriaId,
  };

  try {
    const url = id ? `${apiProdutos}/${id}` : apiProdutos;
    const metodo = id ? "PUT" : "POST";

    const resposta = await fetch(url, {
      method: metodo,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(produto),
    });

    if (!resposta.ok) {
      const erro = await resposta.text();
      throw new Error(erro || "Erro ao salvar produto.");
    }

    mostrarMensagem(
      mensagemProduto,
      id
        ? "Produto atualizado com sucesso!"
        : "Produto cadastrado com sucesso!",
      "green",
    );

    limparFormularioProduto();
    await listarProdutos();
  } catch (error) {
    console.error("Erro ao salvar produto:", error);
    mostrarMensagem(mensagemProduto, "Erro: " + error.message, "red");
  }
});

btnCancelarEdicao.addEventListener("click", () => {
  limparFormularioProduto();
  mostrarMensagem(mensagemProduto, "", "green");
});

btnAtualizar.addEventListener("click", async () => {
  await carregarCategorias();
  await listarProdutos();
});

async function editarProduto(id) {
  try {
    const resposta = await fetch(`${apiProdutos}/${id}`);

    if (!resposta.ok) {
      throw new Error("Produto não encontrado.");
    }

    const produto = await resposta.json();
    preencherFormularioParaEdicao(produto);
  } catch (error) {
    console.error("Erro ao buscar produto para edição:", error);
    mostrarMensagem(mensagemProduto, "Erro: " + error.message, "red");
  }
}

async function excluirProduto(id) {
  const confirmar = confirm("Tem certeza que deseja excluir este produto?");

  if (!confirmar) return;

  try {
    const resposta = await fetch(`${apiProdutos}/${id}`, {
      method: "DELETE",
    });

    if (!resposta.ok) {
      const erro = await resposta.text();
      throw new Error(erro || "Erro ao excluir produto.");
    }

    mostrarMensagem(mensagemProduto, "Produto excluído com sucesso!", "green");
    await listarProdutos();
  } catch (error) {
    console.error("Erro ao excluir produto:", error);
    mostrarMensagem(mensagemProduto, "Erro: " + error.message, "red");
  }
}

window.editarProduto = editarProduto;
window.excluirProduto = excluirProduto;

async function iniciarPagina() {
  await carregarCategorias();
  await listarProdutos();
}

iniciarPagina();

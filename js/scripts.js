class Produto {
  constructor() {
    // Inicialização das propriedades da classe
    this.id = 1;
    this.arrayVendas = []; // Armazena todos os registros de vendas
    this.ordenacaoDescrescente = false; // Controle de estado da ordenação
    this.editId = null; // Armazena o ID do produto que está sendo editado no momento

    // Inserção de dados de exemplo para popular a tabela inicialmente
    this.adicionarFicticios({
      data: "2026-05-10",
      cliente: "Mayan Patrick",
      categoria: "Periféricos",
      nomeProduto: "Monitor Gamer",
      valor: "1200",
    });
    this.adicionarFicticios({
      data: "2026-05-12",
      cliente: "Ana Souza",
      categoria: "Periféricos",
      nomeProduto: "Mouse Mecânico",
      valor: "250",
    });
    this.adicionarFicticios({
      data: "2026-05-14",
      cliente: "Carlos Lima",
      categoria: "Hardware",
      nomeProduto: "Placa de Vídeo",
      valor: "3500",
    });
    this.adicionarFicticios({
      data: "2026-05-15",
      cliente: "Mariana Costa",
      categoria: "Periféricos",
      nomeProduto: "Teclado RGB",
      valor: "180",
    });
    this.adicionarFicticios({
      data: "2026-05-17",
      cliente: "Bruno Silva",
      categoria: "Software",
      nomeProduto: "Pacote Office",
      valor: "400",
    });
  }

  // Método auxiliar para inserir dados iniciais sem passar pela validação de formulário
  adicionarFicticios(dados) {
    dados.id = this.id;
    this.arrayVendas.push(dados);
    this.id++;
  }

  // Lógica principal executada ao clicar no botão "Salvar" ou "Atualizar"
  salvar() {
    let produto = this.lerDados();

    if (this.validaCampos(produto) == true) {
      if (this.editId == null) {
        this.adicionar(produto);
      } else {
        this.atualizar(this.editId, produto);
      }
    }

    this.listaTabela(); // Atualiza a visualização da tabela
    this.atualizarDashboard(); // Reclacula os totais do dashboard
    this.cancelar(); // Limpa os campos do formulário
  }

  // método que renderiza as linhas da tabela dinamicamente
  listaTabela(dados) {
    if (!dados) {
      dados = this.arrayVendas;
    }

    let tbody = document.getElementById(`tbody`);
    tbody.innerText = "";

    for (let i = 0; i < dados.length; i++) {
      let tr = tbody.insertRow();

      let td_id = tr.insertCell();
      let td_data = tr.insertCell();
      let td_cliente = tr.insertCell();
      let td_categoria = tr.insertCell();
      let td_produto = tr.insertCell();
      let td_valor = tr.insertCell();
      let td_acoes = tr.insertCell();

      td_id.innerText = dados[i].id;
      td_data.innerText = dados[i].data;
      td_cliente.innerText = dados[i].cliente;
      td_categoria.innerText = dados[i].categoria;
      td_produto.innerText = dados[i].nomeProduto;
      td_valor.innerText = dados[i].valor;

      let imgEdit = document.createElement("img");
      imgEdit.src = "img/Edit_Pencil_01_BLACK.svg";
      imgEdit.setAttribute(
        "onclick",
        "produto.preparaEdicao(" + JSON.stringify(dados[i]) + ")",
      );

      let imgDelete = document.createElement("img");
      imgDelete.src = "img/Trash_Full_black.svg";
      imgDelete.setAttribute("onclick", "produto.deletar(" + dados[i].id + ")");

      td_acoes.appendChild(imgEdit);
      td_acoes.appendChild(imgDelete);
    }
  }

  // Adiciona um novo produto ao array de dados
  adicionar(produto) {
    produto.valor = parseFloat(produto.valor);
    this.arrayVendas.push(produto);
    this.id++;
  }

  // Atualiza um registro existente no array com base no ID
  atualizar(id, produto) {
    for (let i = 0; i < this.arrayVendas.length; i++) {
      if (this.arrayVendas[i].id == id) {
        this.arrayVendas[i].data = produto.data;
        this.arrayVendas[i].cliente = produto.cliente;
        this.arrayVendas[i].categoria = produto.categoria;
        this.arrayVendas[i].nomeProduto = produto.nomeProduto;
        this.arrayVendas[i].valor = produto.valor;
      }
    }
  }

  // Preenche o formulário lateral com os dados do registro selecionado para edição
  preparaEdicao(dados) {
    this.editId = dados.id;

    document.getElementById("data").value = dados.data;
    document.getElementById("cliente").value = dados.cliente;
    document.getElementById("categoria").value = dados.categoria;
    document.getElementById("produto").value = dados.nomeProduto;
    document.getElementById("valor").value = dados.valor;

    document.getElementById("salvar").value = "Atualizar";
  }

  // Captura os valores digitados nos inputs do formulário
  lerDados() {
    let produto = {};

    produto.id = this.id;
    produto.data = document.getElementById(`data`).value;
    produto.cliente = document.getElementById(`cliente`).value;
    produto.categoria = document.getElementById(`categoria`).value;
    produto.nomeProduto = document.getElementById(`produto`).value;
    produto.valor = document.getElementById(`valor`).value;

    return produto;
  }

  // Verifica se todos os campos obrigatórios foram preenchidos
  validaCampos(produto) {
    let msg = "";

    if (produto.data == "") {
      msg += "- Informe a data \n";
    }
    if (produto.cliente == "") {
      msg += "- Informe o nome do cliente \n";
    }
    if (produto.categoria == "") {
      msg += "- Informe a categoria do pedido \n";
    }
    if (produto.nomeProduto == "") {
      msg += "- Informe o nome do produto \n";
    }
    if (produto.valor == "") {
      msg += "- Informe o valor do produto \n";
    }

    if (msg != "") {
      alert(msg);
      return false;
    }

    return true;
  }

  // Reseta o formulário para o estado original (limpa campos e volta botão para "Salvar")
  cancelar() {
    document.getElementById(`data`).value = "";
    document.getElementById(`cliente`).value = "";
    document.getElementById(`produto`).value = "";
    document.getElementById(`valor`).value = "";

    document.getElementById("salvar").value = "Salvar";
    this.editId = null;
  }

  // Remove um produto do array e da visualização da tabela após confirmação
  deletar(id) {
    if (confirm("Deseja realmente deletar o produto do ID: " + id + "?")) {
      let tbody = document.getElementById(`tbody`);

      for (let i = 0; i < this.arrayVendas.length; i++) {
        if (this.arrayVendas[i].id == id) {
          this.arrayVendas.splice(i, 1);
          tbody.deleteRow(i);
        }
      }
      this.atualizarDashboard();
    }
  }

  // Soma o valor de todos os produtos no array
  calcularTotal() {
    let total = 0;
    for (let i = 0; i < this.arrayVendas.length; i++) {
      total += parseFloat(this.arrayVendas[i].valor);
    }
    return total;
  }

  // Atualiza os elementos visuais do Dashboard (Total, Quantidade e Média)
  atualizarDashboard() {
    let total = this.calcularTotal();
    let qtdPedidos = this.arrayVendas.length;
    let media = qtdPedidos > 0 ? (total / qtdPedidos).toFixed(2) : 0;

    document.getElementById("vendasInfo").innerText =
      "R$ " + total.toFixed(2).replace(".", ",");
    document.getElementById("qtdPedidosInfo").innerText = qtdPedidos;
    document.getElementById("mediaInfo").innerText =
      "R$ " + media.replace(".", ",");
  }

  // Gerencia a lógica de filtragem por texto e ordenação das colunas
  aplicarFiltrosEOrdenacao() {
    let pesquisa = document
      .getElementById("pesquisarInput")
      .value.toLowerCase();
    let ordenacao = document.getElementById("ordenarPor").value;

    // Filtrar por pesquisa
    let dadosFiltrados = this.arrayVendas.filter((venda) => {
      return (
        venda.cliente.toLowerCase().includes(pesquisa) ||
        venda.nomeProduto.toLowerCase().includes(pesquisa) ||
        venda.categoria.toLowerCase().includes(pesquisa)
      );
    });

    // Ordenar
    if (ordenacao !== "") {
      dadosFiltrados.sort((a, b) => {
        let resultado = 0;

        if (ordenacao === "cliente") {
          resultado = a.cliente.localeCompare(b.cliente);
        } else if (ordenacao === "produto") {
          resultado = a.nomeProduto.localeCompare(b.nomeProduto);
        } else if (ordenacao === "valor") {
          resultado = parseFloat(a.valor) - parseFloat(b.valor);
        }

        return this.ordenacaoDescrescente ? -resultado : resultado;
      });
    }

    // Atualizar tabela com dados filtrados e ordenados
    this.listaTabela(dadosFiltrados);
  }

  // Inverte a direção da ordenação (Crescente/Decrescente) e atualiza o botão
  toggleOrdenacao() {
    this.ordenacaoDescrescente = !this.ordenacaoDescrescente;
    let botao = document.getElementById("toggleOrdenacao");
    botao.innerText = this.ordenacaoDescrescente
      ? "↓ Descrescente"
      : "↑ Crescente";
    this.aplicarFiltrosEOrdenacao();
  }
}

// Instanciação da classe e inicialização da interface
var produto = new Produto();

produto.listaTabela(); // Desenha a tabela inicial
produto.atualizarDashboard(); // Calcula indicadores iniciais
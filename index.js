
const prompt = require("prompt-sync")()
const fs = require("fs")

class Tarefa {
  constructor(id, descricao, responsavel, status = "Pendente") {
    this.id = id
    this.descricao = descricao
    this.responsavel = responsavel
    this.status = status
  }
}

class Gerenciador {
  constructor() {
    this.arquivo = "tarefas.json"
    this.tarefas = this.carregar()
  }

  carregar() {
    if (fs.existsSync(this.arquivo)) {
      const dados = fs.readFileSync(this.arquivo, "utf8")
      return dados ? JSON.parse(dados) : []
    }

    fs.writeFileSync(this.arquivo, "[]")
    return []
  }

  salvar() {
    fs.writeFileSync(
      this.arquivo,
      JSON.stringify(this.tarefas, null, 2)
    )
  }

  cadastrar() {
    const descricao = prompt("Nome da tarefa: ")
    const responsavel = prompt("Nome do responsável: ")

    if (!descricao || !responsavel) {
      console.log("Preencha todos os campos!")
      return
    }

    const tarefa = new Tarefa(
      Date.now(),
      descricao,
      responsavel
    )

    this.tarefas.push(tarefa)
    this.salvar()

    console.log("Tarefa cadastrada com sucesso!")
  }

  listar() {
    if (this.tarefas.length === 0) {
      console.log("Nenhuma tarefa cadastrada.")
      return
    }

    console.log("\n--- LISTA DE TAREFAS ---")

    this.tarefas.forEach(tarefa => {
      console.log(`
ID: ${tarefa.id}
Tarefa: ${tarefa.descricao}
Responsável: ${tarefa.responsavel}
Status: ${tarefa.status}
-------------------------
      `)
    })
  }

  alterar() {
    this.listar()

    const id = Number(prompt("Digite o ID da tarefa: "))
    const tarefa = this.tarefas.find(t => t.id === id)

    if (!tarefa) {
      console.log("Tarefa não encontrada!")
      return
    }

    const descricao = prompt("Nova descrição: ")
    const responsavel = prompt("Novo responsável: ")
    const status = prompt("Novo status (Pendente/Concluída): ")

    if (descricao) tarefa.descricao = descricao
    if (responsavel) tarefa.responsavel = responsavel
    if (status) tarefa.status = status

    this.salvar()
    console.log("Tarefa alterada com sucesso!")
  }

  excluir() {
    this.listar()

    const id = Number(prompt("Digite o ID da tarefa: "))
    const quantidadeAntes = this.tarefas.length

    this.tarefas = this.tarefas.filter(t => t.id !== id)

    if (this.tarefas.length === quantidadeAntes) {
      console.log("Tarefa não encontrada!")
      return
    }

    this.salvar()
    console.log("Tarefa excluída com sucesso!")
  }
}

const sistema = new Gerenciador()

let opcao

do {
  console.log(`
===== ORGANIZADOR DE TAREFAS =====

1 - Cadastrar tarefa
2 - Listar tarefas
3 - Alterar tarefa
4 - Excluir tarefa
0 - Sair
  `)

  opcao = prompt("Escolha uma opção: ")

  switch (opcao) {
    case "1":
      sistema.cadastrar()
      break

    case "2":
      sistema.listar()
      break

    case "3":
      sistema.alterar()
      break

    case "4":
      sistema.excluir()
      break

    case "0":
      console.log("Sistema encerrado!")
      break

    default:
      console.log("Opção inválida!")
  }

} while (opcao !== "0")

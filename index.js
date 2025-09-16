const Usuario = require('./class/Usuario')
const Cliente = require('./class/Cliente')
const Administrador = require('./class/Administrador')
const Produto = require('./class/Produto')
const Pedido = require('./class/Pedido')

const user = new Usuario('Thierry', 16)
const admin = new Administrador('João', 17)
const cust = new Cliente('Gustavo', 17)

const p1 = new Produto('Arma', 49.99, 120)
const p2 = new Produto('Carta de Pokemon', 29.99, 30)

user.acessoPainel()
console.log('===============================')

admin.adicionarProduto(p1)
admin.adicionarProduto(p2)
console.log(admin.acessoPainel())
console.log(`Produtos cadastros pelo Administrador:`)
console.log(admin.produtos)
console.log('===============================')


cust.adicionarProduto(p1)
cust.adicionarProduto(p2)
console.log(cust.acessoPainel())
console.log(`Carrinho do cliente:`)
console.log(cust.carrinho)
const pedido = new Pedido(cust, cust.carrinho)
console.log(`Valor total do pedido: ${pedido.calcularTotal()}`)
2
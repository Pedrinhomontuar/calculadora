const resultado = document.querySelector('#resultado')
const expressao = document.querySelector('#expressao')

let conta = ''

const botoes = document.querySelectorAll('.btn')

botoes.forEach(function(botao) {
  botao.addEventListener('click', function() {

    // limpa
    if (botao.id === 'limpar') {
      conta = ''
      resultado.textContent = '0'
      expressao.textContent = ''
      return
    }

    // aqui calcula
    if (botao.id === 'igual') {
      try {
        expressao.textContent = conta
        resultado.textContent = eval(conta)
        conta = String(eval(conta))
      } catch {
        resultado.textContent = 'Erro'
        conta = ''
      }
      return
    }

    // aqui adiciona o valor do botão à conta
    conta += botao.dataset.valor
    resultado.textContent = conta
  })
})
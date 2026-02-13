import React, { useState } from 'react'

let valor = 10;

const Dados = () => {
  let valor = 10;

  const [anotherNumber, setAnotherNumber] = useState(15);

  const [contador, setContador] = useState(0);

  const [numero, setNumero] = useState(10);

  const [nome, setNome] = useState("Maria");

  return (
    <div>
      <div>
        <p>Valor: {valor} </p>

        <button onClick={() => (valor = 15)}>
          Mudar variável
        </button>
      </div>
      <div>
        <p>valor: {anotherNumber}</p>

        <button onClick={() => setAnotherNumber(20)}>
          Mudar Valor
        </button>
      </div>
      <div>
        <p>Contador: {contador}</p>

        <button onClick={() => setContador(contador + 1)}>
          Somar +1
        </button>
      </div>

      <div>
        <p>Nome: {nome}</p>

        <button onClick={() => setNome("João")}>
          Alterar para João
        </button>
      </div>

      <div>
        <p>Número: {numero}</p>

        <button onClick={() => setNumero(numero + 5)}>
          Aumentar +5
        </button>

        <button onClick={() => {
          if (numero - 5 >= 0) {
            setNumero(numero - 5)
          }
        }}>
          Diminuir -5
        </button>
      </div>

    </div>
  )
}

export default Dados

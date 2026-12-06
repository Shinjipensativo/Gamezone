import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import { useState } from 'react'

import Cabecalho from './components/Cabecalho'
import CartaoPerfil from './components/CartaoPerfil'
import Rodape from './components/Rodape'

import minecraft from './assets/capas/minecraft.jpg'
import ultrakill from './assets/capas/ultrakill.jpg'
import rdr2 from './assets/capas/rdr2.jpg'
import re4 from './assets/capas/re4.jpg'
import witcher3 from './assets/capas/witcher3.jpg'
import godofwar from './assets/capas/godofwar.jpg'
import darksouls from './assets/capas/darksouls.jpg'
import eldenring from './assets/capas/eldenring.jpg'
import terraria from './assets/capas/terraria.jpg'

const jogos = [
  {
    jogo: 'Minecraft',
    descricao: 'Explore mundos infinitos, construa e sobreviva à sua maneira.',
    sinopse: 'Minecraft é um jogo de exploração e construção em um mundo formado por blocos. O jogador pode coletar recursos, construir estruturas, enfrentar criaturas e explorar diferentes ambientes.',
    imagem: minecraft,
    genero: ['Sobrevivência'],
    nota: 5.0
  },
  {
    jogo: 'ULTRAKILL',
    descricao: 'Um FPS frenético de ação intensa em um mundo dominado por máquinas.',
    sinopse: 'Em um futuro onde a humanidade desapareceu, máquinas movidas a sangue descem ao Inferno em busca de combustível. O jogador controla V1 em combates rápidos e intensos.',
    imagem: ultrakill,
    genero: ['Ação'],
    nota: 4.8
  },
  {
    jogo: 'Red Dead Redemption 2',
    descricao: 'Viva uma aventura no Velho Oeste com Arthur Morgan.',
    sinopse: 'Acompanhe Arthur Morgan e a gangue Van der Linde em uma jornada pelo Velho Oeste. Entre conflitos, escolhas e mudanças, o grupo tenta sobreviver em um mundo que está se transformando.',
    imagem: rdr2,
    genero: ['Aventura'],
    nota: 5.0
  },
  {
    jogo: 'Resident Evil 4',
    descricao: 'Acompanhe Leon Kennedy em uma missão cheia de mistérios.',
    sinopse: 'Leon S. Kennedy recebe a missão de resgatar a filha do presidente dos Estados Unidos em uma região rural isolada. Lá, ele encontra moradores misteriosos e enfrenta uma ameaça assustadora.',
    imagem: re4,
    genero: ['Ação', 'Terror'],
    nota: 4.9
  },
  {
    jogo: 'The Witcher 3',
    descricao: 'Explore um enorme mundo de fantasia na pele de Geralt.',
    sinopse: 'O jogador assume o papel de Geralt de Rívia, um caçador de monstros que percorre um vasto mundo de fantasia em busca de Ciri, enquanto enfrenta criaturas e decisões difíceis.',
    imagem: witcher3,
    genero: ['RPG', 'Aventura'],
    nota: 4.9
  },
  {
    jogo: 'God of War',
    descricao: 'Acompanhe Kratos e Atreus em uma jornada pela mitologia nórdica.',
    sinopse: 'Kratos vive em uma terra inspirada na mitologia nórdica ao lado de seu filho Atreus. Juntos, eles iniciam uma jornada que envolve desafios, descobertas e a relação entre pai e filho.',
    imagem: godofwar,
    genero: ['Ação', 'Aventura'],
    nota: 4.8
  },
  {
    jogo: 'Dark Souls',
    descricao: 'Enfrente desafios em um mundo sombrio e misterioso.',
    sinopse: 'Em um reino decadente chamado Lordran, o jogador enfrenta criaturas e desafios enquanto descobre os mistérios de um mundo marcado pela maldição dos mortos-vivos.',
    imagem: darksouls,
    genero: ['RPG', 'Ação'],
    nota: 4.7
  },
  {
    jogo: 'Elden Ring',
    descricao: 'Explore as Terras Intermédias e descubra seus segredos.',
    sinopse: 'Explore as Terras Intermédias, um vasto mundo de fantasia criado por FromSoftware. Como Maculado, o jogador busca os fragmentos do Anel Prístino e enfrenta poderosos inimigos.',
    imagem: eldenring,
    genero: ['RPG', 'Ação', 'Aventura'],
    nota: 4.9
  },
  {
    jogo: 'Terraria',
    descricao: 'Construa, explore e enfrente criaturas em um mundo 2D.',
    sinopse: 'Terraria é uma aventura em 2D que combina exploração, construção e combate. O jogador pode minerar, fabricar equipamentos, construir casas e enfrentar diversos chefes.',
    imagem: terraria,
    genero: ['Aventura', 'Sobrevivência'],
    nota: 4.8
  }
]

function App() {
  const [pesquisa, setPesquisa] = useState('')
  const [jogoSelecionado, setJogoSelecionado] = useState(null)
  const [categoria, setCategoria] = useState('Todos')

  const categorias = [
    'Todos',
    'Ação',
    'Aventura',
    'RPG',
    'Sobrevivência',
    'Terror'
  ]

  const jogosFiltrados = jogos.filter((item) => {
    const correspondePesquisa = item.jogo
      .toLowerCase()
      .includes(pesquisa.toLowerCase())

    const correspondeCategoria =
      categoria === 'Todos' || item.genero.includes(categoria)

    return correspondePesquisa && correspondeCategoria
  })

  return (
    <>
      <Cabecalho />

      <main className="container py-5">
        <h1 className="text-center text-info fw-bold mb-2">
          CATÁLOGO DE JOGOS
        </h1>

        <p className="text-center text-secondary mb-4">
          Descubra seu próximo jogo favorito!
        </p>

        {/* Banner de destaque */}
<div
  className="d-flex align-items-center rounded-4 p-4 mb-5"
  style={{
    minHeight: '280px',
    background: `linear-gradient(90deg, #090914 10%, rgba(9, 9, 20, 0.75) 55%, rgba(9, 9, 20, 0.2)), url(${rdr2}) center/cover`,
    border: '1px solid #34345a'
  }}
>
  <div>
    <span className="badge bg-info text-dark mb-3">
      JOGO EM DESTAQUE
    </span>

    <h2 className="text-white fw-bold">
      Red Dead Redemption 2
    </h2>

    <p className="text-light" style={{ maxWidth: '450px' }}>
      Viva uma jornada inesquecível pelo Velho Oeste
      com Arthur Morgan e sua gangue.
    </p>

    <button
      className="btn btn-info fw-bold"
      onClick={() => {
        const jogo = jogos.find(
          (item) => item.jogo === 'Red Dead Redemption 2'
        )
        setJogoSelecionado(jogo)
      }}
    >
      Ver sinopse
    </button>
  </div>
</div>

        {/* Barra de pesquisa */}
        <div className="row justify-content-center mb-4">
          <div className="col-md-7">
            <input
              type="text"
              className="form-control bg-dark text-light border-info"
              placeholder="🔎 Pesquisar jogo..."
              value={pesquisa}
              onChange={(e) => setPesquisa(e.target.value)}
            />
          </div>
        </div>

        {/* Filtros por gênero */}
        <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
          {categorias.map((item) => (
            <button
              key={item}
              className={`btn ${
                categoria === item
                  ? 'btn-info'
                  : 'btn-outline-info'
              }`}
              onClick={() => setCategoria(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Catálogo */}
        <div className="row">
          {jogosFiltrados.length > 0 ? (
            jogosFiltrados.map((item) => (
              <CartaoPerfil
                key={item.jogo}
                jogo={item.jogo}
                descricao={item.descricao}
                imagem={item.imagem}
                nota={item.nota}
                onVerSinopse={() => setJogoSelecionado(item)}
              />
            ))
          ) : (
            <div className="col-12 text-center text-secondary">
              <h4>Nenhum jogo encontrado.</h4>
              <p>Tente pesquisar outro nome ou gênero.</p>
            </div>
          )}
        </div>
      </main>

      {/* Janela da sinopse */}
      {jogoSelecionado && (
        <div
          className="modal d-block"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.85)' }}
          tabIndex="-1"
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content bg-dark border border-info">
              <div className="modal-header border-info">
                <h5 className="modal-title text-info fw-bold">
                  {jogoSelecionado.jogo}
                </h5>

                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setJogoSelecionado(null)}
                  aria-label="Fechar"
                />
              </div>

              <div className="modal-body text-light">
                <img
                  src={jogoSelecionado.imagem}
                  alt={jogoSelecionado.jogo}
                  className="img-fluid rounded mb-3 w-100"
                />

                <h6 className="text-info">Sinopse</h6>
                <p>{jogoSelecionado.sinopse}</p>
              </div>

              <div className="modal-footer border-info">
                <button
                  className="btn btn-outline-info"
                  onClick={() => setJogoSelecionado(null)}
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Rodape />
    </>
  )
}

export default App

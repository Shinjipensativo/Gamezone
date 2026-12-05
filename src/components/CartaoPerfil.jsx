
function CartaoPerfil({ jogo, descricao, imagem, nota, onVerSinopse }) {
  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card game-card h-100">
        <img
          src={imagem}
          className="card-img-top capa-jogo"
          alt={jogo}
        />

        <div className="card-body d-flex flex-column">
          <h5 className="card-title text-info fw-bold">
            {jogo}
          </h5>

          {/* Avaliação com estrelas */}
          <div className="mb-2">
            <span style={{ color: '#ffc107', fontSize: '20px' }}>
              {'★'.repeat(Math.round(nota))}
            </span>

            <span className="text-light ms-2">
              {nota.toFixed(1)} / 5
            </span>
          </div>

          <p className="card-text text-light">
            {descricao}
          </p>

          <button
            className="btn btn-outline-info mt-auto"
            onClick={onVerSinopse}
          >
            Ver sinopse
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartaoPerfil

import { useState } from 'react'
import { Link } from 'react-router-dom'
import './favoritos.css'

function Favoritos() {
  const [titulos, setTitulos] = useState(() => JSON.parse(localStorage.getItem('@primeflix')) || [])

  function excluirTitulo(id, mediaType) {
    const listaAtualizada = titulos.filter((item) => !(item.id === id && (item.media_type || 'movie') === mediaType))
    setTitulos(listaAtualizada)
    localStorage.setItem('@primeflix', JSON.stringify(listaAtualizada))
  }

  return (
    <main className="minha-lista">
      <div className="minha-lista-cabecalho">
        <span>Sua seleção pessoal</span>
        <h1>Minha lista</h1>
        <p>{titulos.length} {titulos.length === 1 ? 'título salvo' : 'títulos salvos'}</p>
      </div>

      {titulos.length ? (
        <div className="lista-salvos">
          {titulos.map((item) => {
            const mediaType = item.media_type || 'movie'
            const nome = item.title || item.name
            return (
              <article key={`${mediaType}-${item.id}`}>
                <div className="salvo-imagem">{item.poster_path ? <img src={`https://image.tmdb.org/t/p/w185${item.poster_path}`} alt="" /> : <span>PrimeFlix</span>}</div>
                <div className="salvo-info"><span>{mediaType === 'movie' ? 'Filme' : 'Série'}</span><h2>{nome}</h2><small>★ {(item.vote_average || 0).toFixed(1)}</small></div>
                <div className="salvo-acoes"><Link to={`/titulo/${mediaType}/${item.id}`}>Ver detalhes</Link><button type="button" onClick={() => excluirTitulo(item.id, mediaType)}>Excluir</button></div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="lista-vazia"><span>☆</span><h2>Sua lista está vazia</h2><p>Salve títulos para encontrá-los rapidamente depois.</p><Link to="/">Explorar catálogo</Link></div>
      )}
    </main>
  )
}

export default Favoritos

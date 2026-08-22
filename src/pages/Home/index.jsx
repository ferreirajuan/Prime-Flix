import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { carregarCatalogo } from '../../services/catalogo'
import './home.css'

const LIMITES = [10, 20, 50]

function Home() {
  const [busca, setBusca] = useState('')
  const [buscaAplicada, setBuscaAplicada] = useState('')
  const [pagina, setPagina] = useState(1)
  const [limite, setLimite] = useState(20)
  const [catalogo, setCatalogo] = useState({ titulos: [], totalResultados: 0, totalPaginas: 1 })
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setBuscaAplicada(busca.trim())
      setPagina(1)
    }, 450)
    return () => clearTimeout(timer)
  }, [busca])

  useEffect(() => {
    const controller = new AbortController()

    async function carregar() {
      setLoading(true)
      setErro('')
      try {
        const resultado = await carregarCatalogo({ busca: buscaAplicada, pagina, limite, signal: controller.signal })
        setCatalogo(resultado)
      } catch (error) {
        if (error.name !== 'CanceledError') setErro('Não foi possível carregar o catálogo. Tente novamente.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    carregar()
    return () => controller.abort()
  }, [buscaAplicada, pagina, limite])

  function alterarLimite(event) {
    setLimite(Number(event.target.value))
    setPagina(1)
  }

  return (
    <main className="catalogo">
      <section className="catalogo-hero">
        <span className="catalogo-destaque">Filmes, séries e animações</span>
        <h1>Seu próximo universo começa aqui.</h1>
        <p>Explore um catálogo completo e encontre histórias para todos os momentos.</p>
        <label className="campo-busca">
          <span className="sr-only">Pesquisar por título</span>
          <span aria-hidden="true">⌕</span>
          <input type="search" value={busca} onChange={(event) => setBusca(event.target.value)} placeholder="Busque por um filme, série ou animação..." />
          {busca && <button type="button" onClick={() => setBusca('')} aria-label="Limpar pesquisa">×</button>}
        </label>
      </section>

      <section className="catalogo-conteudo" aria-busy={loading}>
        <div className="catalogo-toolbar">
          <div>
            <h2>{buscaAplicada ? `Resultados para “${buscaAplicada}”` : 'Catálogo completo'}</h2>
            <p>{catalogo.totalResultados.toLocaleString('pt-BR')} títulos encontrados</p>
          </div>
          <label className="seletor-limite">
            Exibir
            <select value={limite} onChange={alterarLimite}>
              {LIMITES.map((valor) => <option key={valor} value={valor}>{valor}</option>)}
            </select>
            por página
          </label>
        </div>

        {erro && <div className="estado-mensagem estado-erro" role="alert">{erro}</div>}
        {loading ? (
          <div className="grade-catalogo" aria-label="Carregando títulos">
            {Array.from({ length: Math.min(limite, 10) }, (_, index) => <div className="card-skeleton" key={index} />)}
          </div>
        ) : catalogo.titulos.length ? (
          <div className="grade-catalogo">
            {catalogo.titulos.map((titulo) => (
              <article className="card-titulo" key={`${titulo.media_type}-${titulo.id}`}>
                <Link to={`/titulo/${titulo.media_type}/${titulo.id}`} aria-label={`Ver detalhes de ${titulo.titulo}`}>
                  <div className="card-imagem">
                    {titulo.poster_path ? (
                      <img src={`https://image.tmdb.org/t/p/w500${titulo.poster_path}`} alt={`Cartaz de ${titulo.titulo}`} loading="lazy" />
                    ) : <div className="sem-imagem">PrimeFlix</div>}
                    <span className="card-tipo">{titulo.media_type === 'movie' ? 'Filme' : 'Série'}</span>
                    <span className="card-nota">★ {(titulo.vote_average || 0).toFixed(1)}</span>
                  </div>
                  <div className="card-info">
                    <h3>{titulo.titulo}</h3>
                    <p>{titulo.data?.slice(0, 4) || 'Data não informada'}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : !erro && (
          <div className="estado-mensagem"><strong>Nenhum título encontrado.</strong><span>Tente pesquisar usando outras palavras.</span></div>
        )}

        {!loading && !erro && catalogo.totalPaginas > 1 && (
          <nav className="paginacao" aria-label="Paginação do catálogo">
            <button type="button" disabled={pagina === 1} onClick={() => setPagina((atual) => atual - 1)}>← Anterior</button>
            <label>
              <span>Página</span>
              <input type="number" min="1" max={catalogo.totalPaginas} value={pagina} onChange={(event) => {
                const numero = Number(event.target.value)
                if (numero >= 1 && numero <= catalogo.totalPaginas) setPagina(numero)
              }} />
              <span>de {catalogo.totalPaginas.toLocaleString('pt-BR')}</span>
            </label>
            <button type="button" disabled={pagina === catalogo.totalPaginas} onClick={() => setPagina((atual) => atual + 1)}>Próxima →</button>
          </nav>
        )}
      </section>
    </main>
  )
}

export default Home

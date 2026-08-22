import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api from '../../services/api'
import './filme-info.css'

function Filme() {
  const { id, mediaType = 'movie' } = useParams()
  const navigate = useNavigate()
  const [titulo, setTitulo] = useState()
  const [loading, setLoading] = useState(true)
  const [notificacao, setNotificacao] = useState(null)
  const notificacaoTimer = useRef(null)

  useEffect(() => {
    const controller = new AbortController()
    async function carregarTitulo() {
      try {
        const response = await api.get(`/${mediaType}/${id}`, { params: { language: 'pt-BR' }, signal: controller.signal })
        setTitulo({ ...response.data, media_type: mediaType })
      } catch (error) {
        if (error.name !== 'CanceledError') navigate('/', { replace: true })
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    carregarTitulo()
    return () => controller.abort()
  }, [navigate, id, mediaType])

  useEffect(() => () => clearTimeout(notificacaoTimer.current), [])

  function exibirNotificacao(mensagem, tipo) {
    clearTimeout(notificacaoTimer.current)
    setNotificacao({ mensagem, tipo })
    notificacaoTimer.current = setTimeout(() => setNotificacao(null), 3000)
  }

  function salvarTitulo() {
    const listaSalva = JSON.parse(localStorage.getItem('@primeflix')) || []
    const jaExiste = listaSalva.some((item) => item.id === titulo.id && (item.media_type || 'movie') === mediaType)
    if (jaExiste) {
      exibirNotificacao('Este título já está na sua lista.', 'aviso')
      return
    }
    listaSalva.push(titulo)
    localStorage.setItem('@primeflix', JSON.stringify(listaSalva))
    exibirNotificacao('Título salvo com sucesso!', 'sucesso')
  }

  if (loading) return <main className="detalhes-loading">Carregando detalhes...</main>
  if (!titulo) return null

  const nome = titulo.title || titulo.name
  const data = titulo.release_date || titulo.first_air_date
  const generos = titulo.genres?.map((genero) => genero.name).join(' • ')

  return (
    <main className="detalhes">
      {notificacao && <div className={`notificacao notificacao-${notificacao.tipo}`} role="status" aria-live="polite"><span className="notificacao-icone" aria-hidden="true">{notificacao.tipo === 'sucesso' ? '✓' : '!'}</span>{notificacao.mensagem}</div>}
      <div className="detalhes-fundo" style={titulo.backdrop_path ? { backgroundImage: `url(https://image.tmdb.org/t/p/original${titulo.backdrop_path})` } : undefined} />
      <section className="detalhes-conteudo">
        <Link className="voltar" to="/">← Voltar ao catálogo</Link>
        <div className="detalhes-grid">
          <div className="detalhes-poster">
            {titulo.poster_path ? <img src={`https://image.tmdb.org/t/p/w500${titulo.poster_path}`} alt={`Cartaz de ${nome}`} /> : <div className="poster-vazio">PrimeFlix</div>}
          </div>
          <div className="detalhes-info">
            <span className="detalhes-tipo">{mediaType === 'movie' ? 'Filme' : 'Série'}</span>
            <h1>{nome}</h1>
            <div className="detalhes-meta"><span>★ {(titulo.vote_average || 0).toFixed(1)}</span><span>{data?.slice(0, 4) || 'Sem data'}</span>{generos && <span>{generos}</span>}</div>
            <h2>Sinopse</h2>
            <p>{titulo.overview || 'A sinopse deste título ainda não está disponível.'}</p>
            <div className="area-buttons">
              <button className="botao-primario" type="button" onClick={salvarTitulo}>+ Minha lista</button>
              <a className="botao-secundario" target="_blank" rel="noreferrer" href={`https://youtube.com/results?search_query=${encodeURIComponent(`${nome} trailer`)}`}>Assistir trailer ↗</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Filme

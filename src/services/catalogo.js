import api from './api'

const ITENS_POR_BLOCO = 40

function normalizarTitulo(item, mediaType) {
  return { ...item, media_type: mediaType, titulo: item.title || item.name, data: item.release_date || item.first_air_date }
}

async function buscarPagina(endpoint, page, signal) {
  try {
    const response = await api.get(endpoint, {
      params: { language: 'pt-BR', page, include_adult: false },
      signal,
    })
    return response.data
  } catch (error) {
    if (error.name === 'CanceledError') throw error
    return { results: [], total_results: 0 }
  }
}

export async function carregarCatalogo({ busca, pagina, limite, signal }) {
  const inicio = (pagina - 1) * limite
  const fim = inicio + limite
  const primeiroBloco = Math.floor(inicio / ITENS_POR_BLOCO) + 1
  const ultimoBloco = Math.floor((fim - 1) / ITENS_POR_BLOCO) + 1
  const blocos = []
  let totalFilmes = 0
  let totalSeries = 0

  for (let bloco = primeiroBloco; bloco <= ultimoBloco; bloco += 1) {
    const termo = encodeURIComponent(busca)
    const endpointFilmes = busca ? `/search/movie?query=${termo}` : '/discover/movie'
    const endpointSeries = busca ? `/search/tv?query=${termo}` : '/discover/tv'
    const [filmes, series] = await Promise.all([
      buscarPagina(endpointFilmes, bloco, signal),
      buscarPagina(endpointSeries, bloco, signal),
    ])

    totalFilmes = Math.max(totalFilmes, filmes.total_results || 0)
    totalSeries = Math.max(totalSeries, series.total_results || 0)
    blocos.push(...[
      ...filmes.results.map((item) => normalizarTitulo(item, 'movie')),
      ...series.results.map((item) => normalizarTitulo(item, 'tv')),
    ].sort((a, b) => (b.popularity || 0) - (a.popularity || 0)))
  }

  const deslocamento = inicio - (primeiroBloco - 1) * ITENS_POR_BLOCO
  // A TMDB disponibiliza no máximo 500 páginas por consulta.
  const totalResultados = Math.min(totalFilmes + totalSeries, ITENS_POR_BLOCO * 500)
  return {
    titulos: blocos.slice(deslocamento, deslocamento + limite),
    totalResultados,
    totalPaginas: Math.max(1, Math.ceil(totalResultados / limite)),
  }
}

import { useState } from 'react'

const TAMANHOS = ['w342', 'w185']

function ImagemTmdb({ caminho, alt, className = '' }) {
  const [tentativa, setTentativa] = useState(0)
  const [indisponivel, setIndisponivel] = useState(!caminho)

  function tratarErro() {
    if (tentativa < TAMANHOS.length - 1) {
      setTentativa((atual) => atual + 1)
      return
    }

    setIndisponivel(true)
  }

  if (indisponivel) {
    return <div className={`imagem-indisponivel ${className}`} role="img" aria-label={`${alt} — imagem indisponível`}><span>PrimeFlix</span><small>Imagem indisponível</small></div>
  }

  return (
    <img
      className={className}
      src={`https://image.tmdb.org/t/p/${TAMANHOS[tentativa]}${caminho}`}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={tratarErro}
    />
  )
}

export default ImagemTmdb

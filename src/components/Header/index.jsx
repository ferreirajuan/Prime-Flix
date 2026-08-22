import './header.css'
import { Link, NavLink } from 'react-router-dom'
function Header(){
    return (
        <header>
            <div className="header-conteudo">
                <Link className='logo' to="/"><span>Prime</span>Flix</Link>
                <nav aria-label="Navegação principal">
                    <NavLink to="/" end>Explorar</NavLink>
                    <NavLink className='favoritos' to='/favoritos'>Minha lista</NavLink>
                </nav>
            </div>
        </header>
    )
}

export default Header;

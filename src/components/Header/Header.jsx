import { Link, NavLink } from "react-router-dom"
import Headerlogo from "../../assets/header-logo.svg"
import "./header.scss"

function Header() {
	return (
		<header className="header">
			<Link to="/" className="header__logo">
				<img src={Headerlogo} alt="Logo Kasa" />
			</Link>

			<nav className="header__nav">
				<NavLink to="/" className="header__link">
					Accueil
				</NavLink>
				<NavLink to="/about" className="header__link">
					À Propos
				</NavLink>
			</nav>
		</header>
	)
}

export default Header

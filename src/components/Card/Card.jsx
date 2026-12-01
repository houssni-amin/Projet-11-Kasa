import { Link } from "react-router-dom"
import "./card.scss"

function Card({ id, title, cover }) {
	return (
		<div className="card">
			<Link to={`/logement/${id}`} className="card__link">
				<img src={cover} alt={title} className="card__image" />
				<h2 className="card__title">{title}</h2>
			</Link>
		</div>
	)
}

export default Card

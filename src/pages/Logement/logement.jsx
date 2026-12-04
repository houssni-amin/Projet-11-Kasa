import { Navigate, useParams } from "react-router-dom"
import Collapse from "../../components/Collapse/Collapse"
import Slideshow from "../../components/Slideshow/Slideshow"
import logements from "../../data/logements.json"
import "./logement.scss"

const RATING_SCALE = [1, 2, 3, 4, 5]

function Logement() {
	const { id } = useParams()
	const logement = logements.find((item) => item.id === id)

	if (!logement) {
		return <Navigate to="/404" replace />
	}

	const {
		title,
		location,
		description,
		equipments,
		tags,
		host,
		rating,
		pictures,
	} = logement

	const [firstName, lastName] = host.name.split(" ")

	const numericRating = Number(rating)

	return (
		<div className="logement">
			<Slideshow images={pictures} title={title} />

			<section className="logement__header">
				<div>
					<h1 className="logement__title">{title}</h1>
					<p className="logement__location">{location}</p>
					<ul className="logement__tags">
						{tags.map((tag) => (
							<li key={tag} className="logement__tag">
								{tag}
							</li>
						))}
					</ul>
				</div>

				<div className="logement__host-rating">
					<div className="logement__host">
						<div className="logement__host-name">
							<span>{firstName}</span>
							<span>{lastName}</span>
						</div>
						<img
							src={host.picture}
							alt={host.name}
							className="logement__host-picture"
						/>
					</div>

					<div className="logement__rating">
						{RATING_SCALE.map((star) => (
							<svg
								key={star}
								className="logement__star"
								viewBox="0 0 25 24"
								fill="none"
								aria-hidden="true"
							>
								<path
									d="M13.7212 0.843656C13.4728 0.328088 12.9479 0 12.3714 0C11.7949 0 11.2747 0.328088 11.0216 0.843656L8.00788 7.04452L1.27748 8.03816C0.715055 8.12253 0.246365 8.51623 0.0729491 9.05524C-0.100466 9.59424 0.0401406 10.1895 0.443215 10.5879L5.32697 15.4201L4.17399 22.2491C4.08025 22.8115 4.3146 23.3833 4.7786 23.7161C5.24261 24.0489 5.85659 24.0911 6.36278 23.8239L12.3761 20.6133L18.3894 23.8239C18.8956 24.0911 19.5096 24.0536 19.9736 23.7161C20.4376 23.3786 20.6719 22.8115 20.5782 22.2491L19.4205 15.4201L24.3043 10.5879C24.7073 10.1895 24.8526 9.59424 24.6745 9.05524C24.4964 8.51623 24.0324 8.12253 23.47 8.03816L16.7349 7.04452L13.7212 0.843656Z"
									fill={star <= numericRating ? "#FF6060" : "#E3E3E3"}
								/>
							</svg>
						))}
					</div>
				</div>
			</section>

			<section className="logement__collapses">
				<Collapse title="Description" text={description} />

				<Collapse
					title="Équipements"
					text={equipments.map((equipment) => (
						<p key={equipment}>{equipment}</p>
					))}
				/>
			</section>
		</div>
	)
}

export default Logement

import Card from "../../components/Card/Card"
import logements from "../../data/logements.json"
import "./home.scss"

function Home() {
	return (
		<div className="home">
			<section className="home__gallery">
				{logements.map((logement) => (
					<Card
						key={logement.id}
						id={logement.id}
						title={logement.title}
						cover={logement.cover}
					/>
				))}
			</section>
		</div>
	)
}

export default Home

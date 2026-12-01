import Banner from "../../components/Banner/Banner"
import Card from "../../components/Card/Card"
import logements from "../../data/logements.json"
import "./home.scss"
import bannerImage from "../../assets/banner-image.jpeg"

function Home() {
	return (
		<div className="home">
			<Banner image={bannerImage} title={"Chez vous, partout et ailleurs"} />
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

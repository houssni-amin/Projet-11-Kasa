import "./banner.scss"

function Banner({ image, title = "", alt = "Banner image" }) {
	return (
		<div className="banner">
			<img src={image} alt={alt} className="banner__image" />
			<h1 className="banner__title">{title}</h1>
		</div>
	)
}

export default Banner

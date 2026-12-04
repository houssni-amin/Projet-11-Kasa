import { useState } from "react"
import arrowLeft from "../../assets/ArrowSlideshowLeft.svg"
import arrowRight from "../../assets/ArrowSlideshowRight.svg"
import "./slideshow.scss"

function Slideshow({ images = [], title = "Logement" }) {
	const [currentIndex, setCurrentIndex] = useState(0)
	const totalImages = images.length
	const hasMultipleImages = totalImages > 1

	if (totalImages === 0) {
		return null
	}

	const handleNext = () => {
		setCurrentIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1))
	}

	const handlePrev = () => {
		setCurrentIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1))
	}

	return (
		<div className="slideshow">
			<img
				src={images[currentIndex]}
				alt={`${title} ${currentIndex + 1}`}
				className="slideshow__image"
			/>

			{hasMultipleImages && (
				<>
					<button
						type="button"
						onClick={handlePrev}
						className="slideshow__arrow slideshow__arrow--left"
					>
						<img src={arrowLeft} alt="arrow left" />
					</button>

					<p className="slideshow__counter">
						{currentIndex + 1}/{totalImages}
					</p>

					<button
						type="button"
						onClick={handleNext}
						className="slideshow__arrow slideshow__arrow--right"
					>
						<img src={arrowRight} alt="arrow right" />
					</button>
				</>
			)}
		</div>
	)
}

export default Slideshow

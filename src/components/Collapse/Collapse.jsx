import { useState } from "react"
import arrowCollapse from "../../assets/ArrowCollapses.svg"
import "./collapse.scss"

function Collapse({ title, text }) {
	const [isOpen, setIsOpen] = useState(false)

	const toggleCollapse = () => {
		setIsOpen((prev) => !prev)
	}

	return (
		<div className={`collapse ${isOpen ? "collapse--open" : ""}`}>
			<button
				type="button"
				className="collapse__button"
				onClick={toggleCollapse}
			>
				<span className="collapse__title">{title}</span>
				<img src={arrowCollapse} alt="Arrow" className="collapse__arrow" />
			</button>

			<div className="collapse__content">
				<div className="collapse__inner">
					<div className="collapse__body">{text}</div>
				</div>
			</div>
		</div>
	)
}

export default Collapse

import footerLogo from "../../assets/footer-logo.svg"
import "./footer.scss"

function Footer() {
	return (
		<footer className="footer">
			<img src={footerLogo} alt="Logo Kasa" className="footer__logo" />
			<p className="footer__text">© 2020 Kasa. All rights reserved</p>
		</footer>
	)
}

export default Footer

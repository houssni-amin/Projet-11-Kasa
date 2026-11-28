import { BrowserRouter, Route, Routes } from "react-router-dom"
import Footer from "./components/Footer/Footer"
import Header from "./components/Header/Header"
import About from "./pages/About/about"
import Home from "./pages/Home/home"
import Logement from "./pages/Logement/logement"
import NotFound from "./pages/NotFound/notFound"

function App() {
	return (
		<BrowserRouter>
			<Header />
			<Routes>
				<Route path="/" element={<Home />} />

				<Route path="/logement/:id" element={<Logement />} />

				<Route path="/about" element={<About />} />

				<Route path="/*" element={<NotFound />} />
			</Routes>
			<Footer />
		</BrowserRouter>
	)
}

export default App

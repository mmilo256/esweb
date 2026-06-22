import Container from "./Container"

const Footer = () => {
    return (
        <footer className="text-white">
            <div className="bg-slate-800 py-4">
                <Container>
                    <p>Navegación</p>
                </Container>
            </div>
            <div className="bg-slate-950 py-4">
                <Container>
                    <p>2026</p>
                </Container>
            </div>
        </footer>
    )
}

export default Footer
import Button from "./Button"
import Container from "./Container"

const Hero = () => {
    return (
        <main className="bg-sky-600 py-20">
            <Container className="grid grid-cols-2 items-center">
                <div>
                    <h1 className="text-6xl font-extrabold mb-4 text-sky-100">Dicta ad doloribus consequatur natus ex expedita</h1>
                    <p className="mb-10">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta ad doloribus consequatur natus ex expedita.</p>
                    <Button>Botón</Button>
                </div>
                <div>
                    <div className="text-center bg-green-400 h-40 rounded-xl w-96 ml-auto"></div>
                </div>
            </Container>
        </main>
    )
}

export default Hero
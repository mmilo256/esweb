import { NavLink } from "react-router"
import { NAVIGATION } from "../data"
import Container from "./Container"

const Navbar = () => {
    return (
        <nav>
            <div className="border-b border-slate-200 h-16">
                <Container className="flex h-full items-center justify-between">
                    <p>IMAGE</p>
                    <ul className="flex gap-x-4">
                        {NAVIGATION.map(item => (
                            <li key={item.label}>
                                <NavLink to={item.href}>{item.label}</NavLink>
                            </li>
                        ))}
                    </ul>
                </Container>
            </div>
        </nav>
    )
}

export default Navbar
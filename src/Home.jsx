import { Link } from "react-router-dom"

function Home() {

    return (
        <div>
            <ul>
                <li>
                    <Link to='/acerca'>Acerca de nosotros</Link>
                </li>
                <li>
                    <Link to='/contacto'>Contactanos</Link>
                </li>
            </ul>
        </div>
    )
}

export default Home

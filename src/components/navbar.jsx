import { Link, Outlet } from 'react-router-dom'

function Nav() {
    return (
        <>
            <nav className='Nav'>
                    <h1>TWO</h1>
                <ul>
                    <li>
                        <Link to='/'>ToDo-List</Link>
                    </li>

                    <li>
                        <Link to='/projects'>Stop-Watch</Link>
                    </li>
                </ul>
            </nav>
            <Outlet/>
        </>
    )
}

export default Nav

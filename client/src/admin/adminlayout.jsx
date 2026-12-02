import { Link, Outlet } from "react-router-dom";

function Adminlayout() {
    return ( 
        <div className="amain">
            <h1>Welcome to the Admin Interface</h1>
            <nav>
                <Link to="Adashboard">Dashboard</Link>
                <Link to="userdetails">userdetails</Link>
            </nav>
            <Outlet/>
        </div>
     );
}

export default Adminlayout;

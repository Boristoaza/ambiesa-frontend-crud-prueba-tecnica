import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

function Master() {
    return (
        <div className="w-100 min-vh-100">

            <Navbar />

            <main className="w-100 p-4">
                <Outlet />
            </main>

        </div>
    );
}

export default Master;

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Usuarios from '../pages/Usuarios';
import RegistrarUsuario from '../pages/RegistrarUsuario';
import EditarUsuario from '../pages/EditarUsuario';
import Navbar from '../componentes/Navbar';

function Navegacion() {

    return (
        <BrowserRouter>


            {/* Páginas */}
            <Routes>

                <Route path="/" element={<Navigate to="/usuarios" />} />

                <Route path="/usuarios" element={<Usuarios />} />

                <Route path="/usuarios/registrar" element={<RegistrarUsuario />} />

                <Route path="/usuarios/editar" element={<EditarUsuario />} />

            </Routes>

        </BrowserRouter>
    );
}

export default Navegacion;


import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Usuarios from '../pages/Usuarios';
import RegistrarUsuario from '../pages/RegistrarUsuario';
import EditarUsuario from '../pages/EditarUsuario';

import Master from '../componentes/layout/Master';

function Navegacion() {

    return (
        <BrowserRouter>

            <Routes>

                <Route element={<Master />}>

                    <Route path="/" element={<Navigate to="/usuarios" />} />

                    <Route path="/usuarios" element={<Usuarios />} />

                    <Route path="/usuarios/registrar" element={<RegistrarUsuario />} />

                    <Route path="/usuarios/editar" element={<EditarUsuario />} />

                </Route>

            </Routes>

        </BrowserRouter>
    );
}

export default Navegacion;

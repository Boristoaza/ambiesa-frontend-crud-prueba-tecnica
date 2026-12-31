
import { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from "../componentes/layout/Navbar";

import TablaUsuarios from "../componentes/tablas/TablaUsuarios";
import EditarUsuario from "./EditarUsuario";
function Usuarios() {

    const [usuarios, setUsuarios] = useState([]);
    const [idEditar, setIdEditar] = useState(null);

    const cargarUsuarios = () => {
        api.get('/usuarios')
            .then(response => {
                setUsuarios(response.data);
            })
            .catch(error => {
                console.log(error);
            });
    };

    useEffect(() => {
        cargarUsuarios();
    }, []);

    const eliminarUsuario = (id) => {
        if (confirm('¿Eliminar usuario?')) {
            api.delete(`/usuarios/${id}`)
                .then(() => {
                    setUsuarios(usuarios.filter(usuario => usuario.id !== id));
                })
                .catch(error => console.log(error));
        }
    };

    const editarUsuario = (id) => {
        setIdEditar(id);
    };

    return (
        <div>

            {/* <Navbar /> */}

            {idEditar === null ? (

                <>
                    <h2>Lista de usuarios Ambiesa</h2>

                    <TablaUsuarios
                        usuarios={usuarios}
                        eliminarUsuario={eliminarUsuario}
                        editarUsuario={editarUsuario}
                    />
                </>

            ) : (

                <EditarUsuario
                    id={idEditar}
                    cerrar={() => setIdEditar(null)}
                    actualizarLista={cargarUsuarios}
                />

            )}

        </div>
    );
}

export default Usuarios;

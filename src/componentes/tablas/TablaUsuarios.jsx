function TablaUsuarios({ usuarios, eliminarUsuario, editarUsuario }) {

    return (
        <div className="container-fluid mt-4">

            <div className="table-responsive">

                <table className="table table-bordered table-striped table-hover">

                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Identificación</th>
                            <th>Usuario</th>
                            <th>Apellidos</th>
                            <th>Nombres</th>
                            <th>Fecha nacimiento</th>
                            <th>Celular</th>
                            <th>Teléfono</th>
                            <th>Correo personal</th>
                            <th>Estado civil</th>
                            <th>Sexo</th>
                            <th>Dirección</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {usuarios.map(usuario => (
                            <tr key={usuario.id}>
                                <td>{usuario.id}</td>
                                <td>{usuario.identificacion}</td>
                                <td>{usuario.nombre_usuario}</td>
                                <td>{usuario.apellidos}</td>
                                <td>{usuario.nombres}</td>
                                <td>{usuario.fecha_nacimiento}</td>
                                <td>{usuario.celular}</td>
                                <td>{usuario.telefono || '-'}</td>
                                <td>{usuario.correo_personal}</td>
                                <td>{usuario.estado_civil}</td>
                                <td>{usuario.sexo}</td>
                                <td>{usuario.direccion}</td>
                                <td>
                                    <button
                                        className="btn btn-warning btn-sm me-1"
                                        onClick={() => editarUsuario(usuario.id)}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => eliminarUsuario(usuario.id)}
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default TablaUsuarios;
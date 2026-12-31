
import { useState, useEffect } from 'react';
import api from '../services/api';

function EditarUsuario({ id, cerrar, actualizarLista }) {

    const [usuario, setUsuario] = useState({
        identificacion: '',
        nombre_usuario: '',
        apellidos: '',
        nombres: '',
        fecha_nacimiento: '',
        celular: '',
        telefono: '',
        correo_personal: '',
        estado_civil: '',
        sexo: '',
        direccion: ''
    });

    const [cargando, setCargando] = useState(true);

    // CONSULTAR USUARIO POR ID
    useEffect(() => {

        api.get(`/usuarios/${id}`)
            .then(response => {
                setUsuario(response.data);
                setCargando(false);
            })
            .catch(error => {
                console.log(error);
                setCargando(false);
                alert('Error al consultar el usuario');
            });

    }, [id]);

    // CAPTURAR CAMBIOS
    const handleChange = (e) => {
        setUsuario({
            ...usuario,
            [e.target.name]: e.target.value
        });
    };

    // ACTUALIZAR USUARIO
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const response = await api.put(`/usuarios/${id}`, usuario);

            alert(response.data.mensaje);

            actualizarLista();
            cerrar();

        } catch (error) {

            console.log('ERROR:', error);
            console.log('RESPUESTA LARAVEL:', error.response?.data);

            alert('Error al actualizar el usuario');
        }
    };

    if (cargando) {
        return <div className="container py-4">Cargando usuario...</div>;
    }

    return (
        <div className="container py-4">

            <div className="card shadow-sm">

                <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">

                    <h4 className="mb-0">Editar Usuario</h4>

                    <button
                        type="button"
                        className="btn btn-outline-light btn-sm"
                        onClick={cerrar}
                    >
                        ← Atrás
                    </button>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="row g-3">

                            <div className="col-md-6">
                                <label className="form-label">Identificación</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="identificacion"
                                    value={usuario.identificacion ?? ''}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Nombre de usuario</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="nombre_usuario"
                                    value={usuario.nombre_usuario ?? ''}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Apellidos</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="apellidos"
                                    value={usuario.apellidos ?? ''}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Nombres</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="nombres"
                                    value={usuario.nombres ?? ''}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Fecha de nacimiento</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    name="fecha_nacimiento"
                                    value={usuario.fecha_nacimiento ?? ''}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Celular</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="celular"
                                    value={usuario.celular ?? ''}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Teléfono</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="telefono"
                                    value={usuario.telefono ?? ''}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Correo personal</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    name="correo_personal"
                                    value={usuario.correo_personal ?? ''}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Estado civil</label>
                                <select
                                    className="form-select"
                                    name="estado_civil"
                                    value={usuario.estado_civil ?? ''}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Seleccione</option>
                                    <option value="Soltero">Soltero</option>
                                    <option value="Casado">Casado</option>
                                    <option value="Divorciado">Divorciado</option>
                                    <option value="Viudo">Viudo</option>
                                </select>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Sexo</label>
                                <select
                                    className="form-select"
                                    name="sexo"
                                    value={usuario.sexo ?? ''}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Seleccione</option>
                                    <option value="Masculino">Masculino</option>
                                    <option value="Femenino">Femenino</option>
                                </select>
                            </div>

                            <div className="col-12">
                                <label className="form-label">Dirección</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="direccion"
                                    value={usuario.direccion ?? ''}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        <hr className="my-4" />

                        <div className="d-flex justify-content-end gap-2">

                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={cerrar}
                            >
                                Cancelar
                            </button>

                            <button
                                type="submit"
                                className="btn btn-success"
                            >
                                Guardar cambios
                            </button>

                        </div>

                    </form>

                </div>
            </div>
        </div>
    );
}

export default EditarUsuario;

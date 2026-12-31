    import { useState } from 'react';
    import { useNavigate } from 'react-router-dom';
    import api from '../services/api';

    function RegistrarUsuario() {

        const navigate = useNavigate();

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

        const handleChange = (e) => {
            setUsuario({
                ...usuario,
                [e.target.name]: e.target.value
            });
        };

        const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post('/usuarios', usuario);

            console.log(response.data);

            navigate('/usuarios');
            alert('Usuario registrado correctamente');

        } catch (error) {

            console.log('ERROR COMPLETO:', error);

            console.log('RESPUESTA LARAVEL:', error.response?.data);

            console.log('ESTADO HTTP:', error.response?.status);

            alert(JSON.stringify(error.response?.data || error.message));
        }
    };

        return (
            <div className="container py-4">

                <div className="card shadow-sm">

                    <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">

                        <h4 className="mb-0">Registrar Usuario</h4>

                        <button
                            type="button"
                            className="btn btn-outline-light btn-sm"
                            onClick={() => navigate(-1)}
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
                                        value={usuario.identificacion}
                                        onChange={handleChange}
                                        maxLength={10}
                                        required
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">Nombre de usuario</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="nombre_usuario"
                                        value={usuario.nombre_usuario}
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
                                        value={usuario.apellidos}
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
                                        value={usuario.nombres}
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
                                        value={usuario.fecha_nacimiento}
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
                                        value={usuario.celular}
                                        onChange={handleChange}
                                        maxLength={10}
                                        required
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">Teléfono</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="telefono"
                                        value={usuario.telefono}
                                        maxLength={10}
                                        onChange={handleChange}

                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">Correo personal</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        name="correo_personal"
                                        value={usuario.correo_personal}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">Estado civil</label>
                                    <select
                                        className="form-select"
                                        name="estado_civil"
                                        value={usuario.estado_civil}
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
                                        value={usuario.sexo}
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
                                        value={usuario.direccion}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                            </div>

                            <hr className="my-4" />

                            <div className="d-flex justify-content-end gap-2">

                                <button
                                    type="reset"
                                    className="btn btn-secondary"
                                    onClick={() => setUsuario({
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
                                    })}
                                >
                                    Limpiar
                                </button>

                                <button type="submit" className="btn btn-success">
                                    Guardar usuario
                                </button>

                            </div>

                        </form>

                    </div>
                </div>
            </div>
        );
    }

    export default RegistrarUsuario;
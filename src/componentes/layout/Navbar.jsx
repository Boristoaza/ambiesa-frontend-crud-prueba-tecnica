
import { useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    return (
        <nav className="navbar navbar-expand-lg navbar-dark shadow-sm"
            style={{ background: "#0d4597" }}>

            <div className="container-fluid px-4 py-2">

                {/* Logo y nombre */}
                <span
                    className="navbar-brand fw-bold fs-4"
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate("/")}
                >
                    <i className="bi bi-buildings me-2"></i>
                    AMBIESA
                    <small className="ms-2 fw-normal fs-6 text-white-50">
                        | Gestión de usuarios
                    </small>
                </span>

                {/* Botón registrar */}
                <div className="ms-auto">

                    <button
                        className="btn btn-light fw-semibold rounded-3 px-3"
                        onClick={() => navigate("/usuarios/registrar")}
                    >
                        <i className="bi bi-person-plus-fill me-2"></i>
                        Registrar usuario
                    </button>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;

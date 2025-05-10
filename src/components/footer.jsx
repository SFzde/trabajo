import React from "react"
import { Link } from "react-router-dom"
import { Brain, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
    return (
        <footer className="blog-footer mt-5 py-5">
            <div className="container">
                <div className="row">
                    <div className="col-lg-4 mb-4 mb-lg-0">
                        <div className="footer-brand d-flex align-items-center mb-3">
                            <Brain size={28} className="me-2" />
                            <h5 className="m-0">Costo vital</h5>
                        </div>
                        <p className="text-muted">
                            Información médica basada en evidencia para ayudarte a tomar decisiones informadas sobre la salud
                            cerebral.
                        </p>
                        <div className="d-flex align-items-center mt-3">
                            <Mail size={16} className="me-2 text-muted" />
                            <span className="text-muted">contacto@costovital.com</span>
                        </div>
                        <div className="d-flex align-items-center mt-2">
                            <Phone size={16} className="me-2 text-muted" />
                            <span className="text-muted">+34 912 345 678</span>
                        </div>
                        <div className="d-flex align-items-center mt-2">
                            <MapPin size={16} className="me-2 text-muted" />
                            <span className="text-muted">Santa Marta, Colombia</span>
                        </div>
                    </div>
                </div>

                <hr className="my-4" />

                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
                    <p className="text-muted mb-3 mb-md-0" style={{ paddingLeft: '40%' }}>
                        © {new Date().getFullYear()} Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    )
}
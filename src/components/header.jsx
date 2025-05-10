import React from "react"
import PropTypes from "prop-types"
import { Link } from "react-router-dom"
import { Brain } from "lucide-react"

export function Header({ title }) {
    return (
        <header className="blog-header">
            <div className="container">
                <div className="d-flex flex-column flex-md-row align-items-center py-3" style={{paddingLeft: '25%'}}>
                    <Link to="/" className="blog-logo d-flex align-items-center text-decoration-none">
                        <Brain className="me-2" size={32} />
                        <span className="fs-4 fw-bold">{title}</span>
                    </Link>
                </div>
            </div>
        </header>
    )
}

Header.propTypes = {
    title: PropTypes.string.isRequired
}
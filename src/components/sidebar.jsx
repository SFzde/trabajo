import React, { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

export function Sidebar({ categories, activeCategory }) {
    const cardBodyRef = useRef(null);
    const [isFixed, setIsFixed] = useState(false);

    const initialOffset = useRef(null); // Guardar la posición original

    useEffect(() => {
        if (cardBodyRef.current) {
            // Guardamos la posición inicial del elemento respecto al viewport + scroll actual
            const rect = cardBodyRef.current.getBoundingClientRect();
            initialOffset.current = rect.top + window.scrollY;
        }

        const handleScroll = () => {
            if (initialOffset.current === null) return;

            const scrollTop = window.scrollY;

            if (scrollTop >= initialOffset.current && !isFixed) {
                setIsFixed(true);
            } else if (scrollTop < initialOffset.current && isFixed) {
                setIsFixed(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [isFixed]); // Solo actualiza si cambia `isFixed`

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="mb-4 mb-md-0 ms-2">
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body mb-4 mb-md-0">
                    <h4 className="sidebar-title">Participantes</h4>
                    <ul className="list-unstyled">
                        <li className="mb-2">
                            Beidis Patricia Carrasquilla Ortiz
                        </li>
                        <li className="mb-2">
                            Eliana Maria Avendaño Garcia
                        </li>
                        <div className="mb-4 mb-md-0 ms-2">
                            <h5 className="footer-title mb-3">Grupo</h5>
                            <p>15297834_5</p>
                        </div>
                    </ul>
                </div>
            </div>

            <div className="card border-0 shadow-sm mb-4">
                <div
                    ref={cardBodyRef}
                    className={`card-body ${isFixed ? "position-fixed top-0" : ""}`}
                    style={{ width: '384px' }}
                >
                    <h4 className="sidebar-title">Categorías</h4>
                    <ul className="list-group list-group-flush category-list">
                        {categories.map((category, index) => (
                            <li
                                key={index}
                                className={`list-group-item d-flex justify-content-between align-items-center border-0 px-0 ${activeCategory === category.name ? "active" : ""}`}
                                onClick={() => scrollToSection(category.name)}
                            >
                                {category.name}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

Sidebar.propTypes = {
    categories: PropTypes.arrayOf(
        PropTypes.shape({
            name: PropTypes.string.isRequired,
            count: PropTypes.number.isRequired,
        })
    ).isRequired,
    activeCategory: PropTypes.string.isRequired,
    setActiveCategory: PropTypes.func.isRequired,
};
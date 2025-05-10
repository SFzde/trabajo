import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { Calendar, User, Tag } from "lucide-react";

export function BlogPost({ post }) {
    return (
        <article className="blog-post mb-5">
            <div className="card border-0 shadow-sm">
                <div className="row g-0">
                    <div className="col-md-4">
                        <img
                            src={post.imageUrl || "/foto.png"}
                            alt={post.title}
                            width={400}
                            height={200}
                            className="img-fluid rounded-start blog-post-image"
                        />
                    </div>
                    <div className="col-md-8">
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center mb-2">
                                <span className="badge bg-primary">{post.category}</span>
                                <div className="post-date text-muted small">
                                    <Calendar size={14} className="me-1" />
                                    {post.date}
                                </div>
                            </div>
                            <h3 className="card-title">
                                <Link to={`/post/${post.id}`} className="text-decoration-none text-dark">
                                    {post.title}
                                </Link>
                            </h3>
                            <p className="card-text">{post.excerpt}</p>
                            <div className="d-flex justify-content-between align-items-center mt-3">
                                <div className="tags">
                                    {post.tags.map((tag, index) => (
                                        <Link
                                            key={index}
                                            to={`/tag/${tag}`}
                                            className="badge bg-light text-dark text-decoration-none me-1"
                                        >
                                            <Tag size={12} className="me-1" />
                                            {tag}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                            <Link to={`/post/${post.id}`} className="btn btn-outline-primary btn-sm mt-3">
                                Leer más
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}

BlogPost.propTypes = {
    post: PropTypes.shape({
        id: PropTypes.number.isRequired,
        title: PropTypes.string.isRequired,
        excerpt: PropTypes.string.isRequired,
        date: PropTypes.string.isRequired,
        category: PropTypes.string.isRequired,
        imageUrl: PropTypes.string.isRequired,
        tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    }).isRequired,
};
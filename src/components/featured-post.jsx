import React from "react";
import { Link } from "react-router-dom";
import { Calendar, User } from "lucide-react";

export function FeaturedPost({ post, shrink }) {
  return (
    <div className="featured-post">
      <div className="card text-white border-0">
        <img
          src={post.imageUrl || "/placeholder.svg"}
          alt={post.title}
          width={800}
          height={400}
          className={`card-img featured-image ${shrink ? "shrink" : ""}`}
        />
        <div className="card-img-overlay featured-overlay d-flex flex-column justify-content-end">
          <div className="featured-content">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="badge bg-danger">{post.category}</span>
              <div className="post-date text-white small">
                <Calendar size={14} className="me-1" />
                {post.date}
              </div>
            </div>
            <h2 className="card-title featured-title mb-2">
              <Link to={`/post/${post.id}`} className="text-white text-decoration-none">
                {post.title}
              </Link>
            </h2>
            <p className="card-text featured-excerpt mb-3">{post.excerpt}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
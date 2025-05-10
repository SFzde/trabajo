import { useState } from "react"
import { Header } from "./components/header"
import { BlogPost } from "./components/blog-post"
import { Sidebar } from "./components/sidebar"
import { Footer } from "./components/footer"
import { FeaturedPost } from "./components/featured-post"
import "bootstrap/dist/css/bootstrap.min.css"

const today = new Date();

// Sample blog post data
const blogPosts = [
    {
        id: 1,
        title: "Señales tempranas de problemas cerebrales que no debes ignorar",
        excerpt:
            "Reconocer estas señales puede marcar la diferencia entre un tratamiento oportuno y complicaciones graves...",
        date: "10 Mayo, 2025",
        category: "Prevención",
        imageUrl: "/foto.png?height=200&width=400",
        tags: ["cerebro", "síntomas", "prevención"],
    },
    {
        id: 2,
        title: "Nutrición cerebral: Alimentos que potencian tu capacidad cognitiva",
        excerpt: "La dieta mediterránea ha demostrado beneficios significativos para la salud cerebral a largo plazo...",
        date: "5 Mayo, 2025",
        category: "Nutrición",
        imageUrl: "/foto.png?height=200&width=400",
        tags: ["nutrición", "dieta", "memoria"],
    },
    {
        id: 3,
        title: "El impacto del estrés crónico en la salud cerebral",
        excerpt:
            "Nuevos estudios revelan cómo el estrés prolongado puede alterar la estructura cerebral y aumentar el riesgo de...",
        date: "1 Mayo, 2025",
        category: "Investigación",
        imageUrl: "/foto.png?height=200&width=400",
        tags: ["estrés", "neurociencia", "salud mental"],
    },
    {
        id: 4,
        title: "Avances en tratamientos para enfermedades neurodegenerativas",
        excerpt:
            "Las terapias innovadoras están mostrando resultados prometedores en la ralentización de la progresión de...",
        date: "25 Abril, 2025",
        category: "Tratamientos",
        imageUrl: "/foto.png?height=200&width=400",
        tags: ["alzheimer", "parkinson", "investigación"],
    },
]

// Featured post
const featuredPost = {
    id: 0,
    title: "Decisiones críticas: Cuándo cada minuto cuenta en emergencias cerebrales",
    excerpt:
        "En casos de accidente cerebrovascular, cada minuto que pasa sin tratamiento puede significar la pérdida de millones de neuronas. Aprende a reconocer los síntomas y actuar con rapidez para salvar vidas y prevenir daños permanentes.",
    date: today.toLocaleDateString(),
    category: "Emergencias",
    imageUrl: "/foto.png?height=400&width=800",
    tags: ["emergencia", "stroke", "primeros auxilios"],
}

// Categories
const categories = [
    { name: "Prevención", count: 12 },
    { name: "Nutrición", count: 8 },
    { name: "Investigación", count: 15 },
    { name: "Tratamientos", count: 10 },
    { name: "Emergencias", count: 5 },
    { name: "Salud Mental", count: 9 },
]

export default function BlogHome() {
    const [activeCategory, setActiveCategory] = useState("Todos")

    const filteredPosts =
        activeCategory === "Todos" ? blogPosts : blogPosts.filter((post) => post.category === activeCategory)

    return (
        <div className="blog-container">
            <Header title="Costo vital: Decisiones que salvan cerebros 🧠" />

            <div className="container mt-4">
                <FeaturedPost post={featuredPost} />

                <div className="row mt-5">
                    <div className="col-md-8">
                        <h2 className="section-title mb-4">Artículos Recientes</h2>
                        {filteredPosts.map((post) => (
                            <BlogPost key={post.id} post={post} />
                        ))}
                    </div>

                    <div className="col-md-4">
                        <Sidebar
                            categories={categories}
                            activeCategory={activeCategory}
                            setActiveCategory={setActiveCategory}
                        />
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    )
}
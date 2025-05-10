import './App.css';
import { useState, useRef, useEffect } from "react";
import { Header } from "./components/header";
import { BlogPost } from "./components/blog-post";
import { Sidebar } from "./components/sidebar";
import { Footer } from "./components/footer";
import { FeaturedPost } from "./components/featured-post";
import "bootstrap/dist/css/bootstrap.min.css";

const today = new Date();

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
};

// Categories
const categories = [
  { name: "Conceptos importantes" },
  { name: "Farmacocinética" },
  { name: "Acción Farmacológica" },
  { name: "Argumentación del estudio farmacoeconómico seleccionado" },
  { name: "Argumento sobre la elección de alternativas en el estudio farmacoeconómico de ACTILYSE" },
  { name: "Método de Análisis" },
  { name: "Pertinencia para la toma de decisiones en salud" },
  { name: "Las principales conclusiones del artículo" }
];

const conceptosImportantes = [
  {
    name: "Farmacoeconomía",
    text: "El estudio de los costos asociados con los tratamientos médicos, comparando los beneficios que estos proporcionan en términos de salud. Este concepto se utiliza para determinar qué opciones terapéuticas son más viables económica y clínicamente."
  },
  {
    name: "Costos Directos",
    text: "Incluyen los costos relacionados con la adquisición del medicamento, hospitalización, y cualquier procedimiento necesario para administrar el tratamiento."
  },
  {
    name: "Costos Indirectos",
    text: "Abarcan las pérdidas asociadas con la incapacidad laboral, la reducción en la calidad de vida y la discapacidad a largo plazo."
  },
  {
    name: "QALY (Quality-Adjusted Life Year)",
    text: "Es una medida utilizada para evaluar la calidad y la cantidad de vida ganada con una intervención."
  },
  {
    text: "La farmacoeconomía no se restringe a considerar sólo costos sino también considera la eficacia, la seguridad y cambios en la calidad de vida. De modo que, podríamos decir que, dentro de los objetivos que persigue la evaluación económica de medicamentos está la búsqueda de maximización de beneficios, en el sentido amplio, ante la minimización de costos."
  }
]

const accionFarmacologica = [
  {
    name: "Mecanismo de acción",
    text: "El principio activo del ACTILYSE, es alteplasa, un activador tisular del plasminógeno recombinante humano, una glucoproteína que activa el plasminógeno directamente a plasmina. Cuando se administra por vía endovenosa, alteplasa permanece relativamente inactivo en el sistema circulatorio. Una vez unido a la fibrina, se activa induciendo la conversión de plasminógeno a plasmina, conduciendo a la disolución del coágulo de fibrina."
  },
  {
    name: "Farmacodinamia",
    text: "Debido a su relativa especificidad por la fibrina, alteplasa a una dosis de 100 mg lleva a una escasa reducción de los niveles de fibrinógeno circulante, hasta cerca del 60% en 4 horas, lo cual generalmente es revertido hasta más del 80% después de 24 horas. El plasminógeno y la alfa-2-antiplasmina, disminuyen a cerca del 20% y 35%, respectivamente, después de 4 horas, y aumentan de nuevo, a más del 80% a las 24 horas. Una reducción marcada y prolongada del nivel de fibrinógeno circulante sólo se observa en unos pocos pacientes."
  }
]

const agumentos = [
  {
    name: "Argumentación del estudio farmacoeconómico seleccionado 🗒",
    text: "El estudio farmacoeconómico de ACTILYSE® utilizado en este análisis proviene de información oficial proporcionada por la farmacéutica Boehringer Ingelheim. Este estudio resalta la efectividad de ACTILYSE® en la reducción de la discapacidad asociada al accidente cerebrovascular isquémico, y cómo su costo puede justificarse frente a los beneficios en términos de calidad de vida y años de vida ajustados por calidad (QALYs). En el contexto del curso, reflexionamos sobre cómo estos estudios farmacoeconómicos influyen en la asignación de recursos dentro del sistema de salud y nos permiten observar más allá del precio inmediato de un medicamento, considerándolo dentro de un contexto más amplio de sostenibilidad y eficacia. La alteplasa es una opción terapéutica fundamental en el manejo de eventos trombóticos agudos, con un perfil farmacocinético que permite una acción rápida y controlada.Los estudios toxicológicos han demostrado que su principal efecto adverso es el aumento en la tendencia al sangrado en dosis elevadas, sin evidencia de mutagenicidad o teratogenicidad significativa en humanos."
  },
  {
    name: "Argumento sobre la elección de alternativas en el estudio farmacoeconómico de ACTILYSE®",
    text: "La elección adecuada de alternativas comparativas es un paso crítico en la evaluación farmacoeconómica, ya que garantiza la relevancia y utilidad de los resultados para la toma de decisiones en salud. En el estudio de ACTILYSE® (alteplasa) utilizado en este análisis, se ha optado por compararlo con otras alternativas razonables en el tratamiento del accidente cerebrovascular isquémico agudo, como pueden ser otros trombolíticos, el manejo paliativo, la no intervención o incluso la intervención quirúrgica cuando aplica. Esta selección responde al principio de balance entre exhaustividad y simplicidad, priorizando aquellas opciones con evidencia clínica robusta, uso frecuente en la práctica médica y relevancia en el contexto del sistema de salud. Además, al basarse en información oficial del laboratorio productor, se debe complementar con una revisión bibliográfica independiente para reducir sesgos y fortalecer la objetividad del análisis. Esto permite valorar no solo la eficacia y seguridad de ACTILYSE®, sino también su impacto en indicadores como los años de vida ajustados por calidad (QALYs), proporcionando una visión integral que trasciende el costo inmediato del medicamento. En última instancia, este enfoque comparativo riguroso apoya decisiones clínicas y políticas orientadas a la sostenibilidad, la equidad y la eficiencia en el uso de los recursos disponibles.",
    photo: "/foto2.png"
  }
]

const analisis = [
  {
    name: "Análisis de costo-utilidad",
    text: "En el análisis de costo-utilidad (ACU), se mide la relación entre los costos y los beneficios, que en este caso se evalúan en términos de QALYs (Años de Vida Ajustados por Calidad). Este análisis es útil para tratamientos como ACTILYSE®, que tienen un impacto en la calidad de vida, no solo en la supervivencia. El costo por QALY ganado es un indicador clave en los análisis de costo-utilidad. En el caso de ACTILYSE®, dado su coste relativamente alto, pero su alta efectividad en la mejora de los resultados de salud, se justificaría como una opción coste-efectiva, ya que mejora la calidad de vida y reduce las discapacidades post-ACVi."
  },
  {
    name: "Análisis de costo-beneficio",
    text: "El análisis de costo-beneficio compara todos los costos de un tratamiento con todos los beneficios monetarios que genera. Si los beneficios monetarios superan los costos, el tratamiento se considera coste-efectivo."
  },
  {
    name: "Análisis costo-efectividad",
    text: "En este tipo de evaluación económica se comparan los efectos sobre la salud y sobre los recursos de dos o más opciones. El análisis de costo-efectividad de alteplasa es fundamental porque, aunque el costo inicial del medicamento es relativamente alto, se compensan con los beneficios a largo plazo derivados de la mejora en la salud del paciente y la reducción en costos de cuidado médico continúo asociado con discapacidades permanentes."
  },
  {
    name: "Análisis de minimización de costos",
    text: "Este análisis se utiliza cuando dos o más intervenciones tienen eficacia clínica equivalente, por lo que la comparación se enfoca únicamente en los costos asociados a cada una."
  }
]

function App() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [shrinkFeatured, setShrinkFeatured] = useState(false);
  const featuredRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (featuredRef.current) {
        const rect = featuredRef.current.getBoundingClientRect();
        const halfHeight = rect.height / 2;
        setShrinkFeatured(rect.bottom < halfHeight);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Función para limpiar los símbolos
  const cleanId = (text) => {
    if (!text) return '';
    return text.replace(/[®🗒]/g, '').trim();
  };


  return (
    <div className="blog-container">
      <Header title="Costo vital: Decisiones que salvan cerebros 🧠" />

      <div className="container mt-4">
        <div ref={featuredRef} className="mb-4">
          <FeaturedPost post={featuredPost} shrink={shrinkFeatured} />
        </div>

        <div className="row mt-5">
          <div className="col-md-8">
            <section id="Conceptos importantes">
              <h2 className="section-title mb-4 mt-5">Conceptos importantes 🚨</h2>
              {conceptosImportantes?.length > 0 &&
                conceptosImportantes.map(CI => (
                  <>
                    <h4>{CI?.name}</h4>
                    <p>{CI?.text}</p>
                  </>
                ))
              }
            </section>
            <section id="Farmacocinética">
              <h2 className="section-title mb-4 mt-5">Farmacocinética</h2>
              <p>El Alteplasa se elimina rápidamente del torrente sanguíneo y se metaboliza principalmente en el hígado (depuración plasmática 550-680 ml/min). En condiciones fisiológicas, la mayor parte de alteplasa en la circulación está unida a inhibidores. La depuración hepática de la alteplasa no se ve alterada por la presencia de otras proteínas, incluidos los inhibidores de la alteplasa. Los complejos de alteplasa y su inhibidor se eliminan como alteplasa libre. El t½ alfa, vida media plasmática relevante, es de 4-5 minutos. Esto significa que después de 20 minutos, menos del 10% del valor inicial está presente en el plasma. Para la cantidad residual que queda en un compartimiento profundo, se midió una vida media beta de alrededor de 40 minutos.</p>
            </section>

            <section id="Acción Farmacológica">
              <h2 className="section-title mb-4 mt-5">Acción Farmacológica</h2>
              {accionFarmacologica?.length > 0 &&
                accionFarmacologica.map(af => (
                  <>
                    <h4>{af?.name}</h4>
                    <p>{af?.text}</p>
                  </>
                ))
              }
            </section>

            {agumentos?.length > 0 &&
              agumentos.map(arg => (
                <section id={cleanId(arg?.name)} key={arg?.name}>
                  <h2 className="section-title mb-4 mt-5">{arg?.name}</h2>
                  <div className='d-flex'>
                    <p>{arg?.text}</p>
                    <img src={arg?.photo} height='100%' width='30%' className='mt-5' />
                  </div>
                </section>
              ))
            }

            <section id="Método de Análisis">
              <h2 className="section-title mb-4 mt-5">Método de Análisis 📚</h2>
              {analisis?.length > 0 &&
                analisis.map(an => (
                  <>
                    <h4>{an?.name}</h4>
                    <p>{an?.text}</p>
                  </>
                ))
              }
            </section>

            <h4>Aplicación a Alteplase en ACV</h4>
            <ul>
              <li>Supuesto clave:</li>
              <p>Alteplase y el tratamiento alternativo (por ejemplo, tratamiento estándar sin trombólisis) tienen resultados clínicos similares en determinados grupos de pacientes.</p>
              <li>Se comparan únicamente los costos directos e indirectos:</li>
              <ul>
                <li>Costos directos médicos:</li>
                <p>Precio del fármaco, hospitalización, estudios de imagen, seguimiento</p>
                <li>Costos indirectos:</li>
                <p>Pérdida de productividad, días de rehabilitación, dependencia a largo plazo.</p>
              </ul>
              <li>Resultado esperado:</li>
              <p>Si Alteplase tiene el mismo efecto terapéutico, pero implica menores costos totales (por reducir estancia hospitalaria o necesidad de cuidados posteriores), se considera más eficiente.</p>
            </ul>

            <h4>Análisis de rentabilidad</h4>
            <p>Evalúa la relación entre el costo de la intervención y los beneficios monetarios generados por esta. Es un análisis estrictamente económico: se convierte el beneficio en términos monetarios (no clínicos).</p>

            <h4>Aplicación a Alteplase en ACV</h4>
            <ul>
              <li>Se estima el retorno económico derivado del uso de Alteplase:</li>
              <ul>
                <li>Reducción de la discapacidad a largo plazo genera ahorro en cuidados posteriores.</li>
                <li>Reinserción laboral anticipada de pacientes tratados con éxito.</li>
              </ul>
              <li>Se calcula el índice beneficio/costo (B/C):</li>
              <p>Índice B/C= Beneficios monetarios esperados</p>
              <li>Interpretación:</li>
              <ul>
                <li>{'Si B/C > 1, el uso de Alteplase es rentable económicamente.'}</li>
                <li>{'Si B/C < 1, no se justifica su uso desde un enfoque puramente económico.'}</li>
              </ul>
            </ul>

            <section id="Pertinencia para la toma de decisiones en salud">
              <h2 className="section-title mb-4 mt-5">Pertinencia para la toma de decisiones en salud🩺🏥</h2>
              <p>
                Reflexionando sobre la pertinencia de este análisis en la toma de decisiones, observamos que el uso de ACTILYSE® es vital en contextos donde se requiere una intervención rápida. La eficacia del tratamiento se maximiza dentro de las primeras 4.5 horas desde el inicio de los síntomas. Esto hace que las decisiones sobre la administración de ACTILYSE® no solo dependan de su costo, sino también de la infraestructura del hospital y la disponibilidad de recursos médicos.
                En términos de política sanitaria, los sistemas de salud deben evaluar los costos de los medicamentos como ACTILYSE® no solo en función de su precio directo, sino también considerando el impacto que tendrá sobre la reducción de incapacidades y los costos de atención a largo plazo. De acuerdo con las lecturas previas, esta visión integral es esencial para la asignación eficiente de recursos en un sistema sanitario con presupuestos limitados.
              </p>
            </section>

            <section id="Las principales conclusiones del artículo">
              <h2 className="section-title mb-4 mt-5">Las principales conclusiones del artículo 🗒</h2>
              <p>El análisis farmacoeconómico de ACTILYSE® (alteplasa) en el tratamiento del accidente cerebrovascular isquémico (ACVi) demuestra que, pese a su elevado costo inicial y los riesgos asociados, su uso temprano es coste-efectivo al reducir significativamente la discapacidad a largo plazo y mejorar la calidad de vida de los pacientes, lo que genera ahorros en rehabilitación, atención médica continua y pérdida de productividad. Esta evaluación, contextualizada en el curso, nos permitió comprender que la farmacoeconomía no solo calcula costos, sino que también orienta decisiones clínicas y de política pública, al valorar el impacto real de las intervenciones en salud. Como grupo, concluimos que ACTILYSE® es una opción viable y recomendable en sistemas de salud con infraestructura adecuada, y que la evaluación crítica de su valor contribuye a una distribución más eficiente y ética de los recursos sanitarios.</p>
            </section>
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
    </div >
  );
}

export default App;
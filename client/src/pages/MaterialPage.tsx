import React from 'react';
import { Button } from '@/components/ui/button';
import { Book, FileText, Video, Download } from 'lucide-react';
import HashLink from '@/components/HashLink';
import MaterialFolders, { MaterialFolder } from '@/components/MaterialFolders';

interface MaterialItemProps {
  title: string;
  description: string;
  type: 'book' | 'file' | 'video';
  downloadLink?: string;
  viewLink?: string;
  internal?: boolean;
  solutionsLink?: string;
}

const MaterialItem: React.FC<MaterialItemProps> = ({ title, description, type, downloadLink, viewLink, internal = false, solutionsLink }) => {
  // Función para obtener el icono según el tipo de material
  const getIcon = () => {
    switch (type) {
      case 'book':
        return <Book className="h-8 w-8 text-primary" />;
      case 'file':
        return <FileText className="h-8 w-8 text-primary" />;
      case 'video':
        return <Video className="h-8 w-8 text-primary" />;
      default:
        return <FileText className="h-8 w-8 text-primary" />;
    }
  };

  return (
    <div className="flex items-start p-4 border rounded-lg bg-card">
      <div className="mr-4 mt-1">{getIcon()}</div>
      <div className="flex-1">
        <h3 className="font-heading font-bold text-lg mb-1">{title}</h3>
        <p className="text-muted-foreground text-sm mb-3">{description}</p>
        <div className="flex flex-wrap gap-2">
          {downloadLink && (
            <a href={downloadLink} download>
              <Button size="sm" variant="outline" className="text-xs flex items-center gap-1">
                <Download className="h-3 w-3" /> Descargar
              </Button>
            </a>
          )}
          {viewLink && (
            internal ? (
              <HashLink to={viewLink}>
                <Button size="sm" variant="secondary" className="text-xs">
                  Ver material
                </Button>
              </HashLink>
            ) : (
              <a href={viewLink} target="_blank" rel="noopener noreferrer">
                <Button size="sm" variant="secondary" className="text-xs">
                  Ver material
                </Button>
              </a>
            )
          )}
          {solutionsLink && (
            <a href={solutionsLink} target="_blank" rel="noopener noreferrer">
              <Button size="sm" variant="outline" className="text-xs">
                Soluciones
              </Button>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

type TrainingItem = Omit<MaterialItemProps, 'type'> & { type: 'book' | 'file' | 'video' };

const MaterialPage: React.FC = () => {
  // Datos de los materiales por categoría
  const problemSets = [
    {
      title: "Problemas Fase Local 1997-2024",
      description: "Colección de problemas propuestos en la fase local de los últimos años.",
      type: "file" as const,
      downloadLink: "https://github.com/Jerry-Master/PrepOME/raw/refs/heads/main/Material/localOME.zip",
      viewLink: "https://www.rsme.es/olimpiada-matematica-espanola/problemas-propuestos-y-resultados/"
    },
    {
      title: "Problemas Fase Autonómica 2019-2025",
      description: "Problemas de la fase autonómica con soluciones.",
      type: "file" as const,
      downloadLink: "https://github.com/Jerry-Master/PrepOME/raw/refs/heads/main/Material/OMA.zip",
      viewLink: "https://web.ujaen.es/eventos/omatematica/oma/oma6.php"
    },
    {
      title: "Colección histórica problemas OME 1993-2025",
      description: "Recopilación de problemas propuestos en las últimas ediciones de la Olimpiada Matemática Española.",
      type: "file" as const,
      downloadLink: "https://github.com/Jerry-Master/PrepOME/raw/refs/heads/main/Material/OME.zip",
      viewLink: "https://www.rsme.es/olimpiada-matematica-espanola/problemas-propuestos-y-resultados/"
    },
    {
      title: "Coleccción histórica Competición Kurschak 1894-2003",
      description: "Esta es la olimpiada más antigua del mundo.",
      type: "file" as const,
      downloadLink: "https://github.com/Jerry-Master/PrepOME/raw/refs/heads/main/Material/ek_competitions.pdf",
      viewLink: "http://www.batmath.it/matematica/raccolte_es/ek_competitions/ek_competitions.pdf"
    }
  ];

  // Cada carpeta agrupa materiales. Las carpetas vacías no se muestran.
  const sessions2026: TrainingItem[] = [
    {
      title: "Sesión 12 diciembre 2026: Resolución de problemas variados",
      description: "Problemas variados combinando los temas vistos hasta el momento.",
      type: "file" as const,
      viewLink: "material/Preparacion_Granada_2026_12_12.pdf"
    },
    {
      title: "Sesión 28 noviembre 2026: Álgebra III",
      description: "Ecuaciones funcionales.",
      type: "file" as const,
      viewLink: "material/Preparacion_Granada_2026_11_28.pdf"
    },
    {
      title: "Vademécum de ecuaciones funcionales",
      description: "Resumen de técnicas y estrategias (sesión 28 noviembre 2026).",
      type: "file" as const,
      viewLink: "material/Ecuaciones-funcionales-Vademecum.pdf"
    },
    {
      title: "Sesión 21 noviembre 2026: Geometría II",
      description: "Geometría computacional.",
      type: "file" as const,
      viewLink: "material/Preparacion_Granada_2026_11_21.pdf"
    },
    {
      title: "Sesión 14 noviembre 2026: Álgebra II",
      description: "Desigualdades.",
      type: "file" as const,
      viewLink: "material/Preparacion_Granada_2026_11_14.pdf"
    },
    {
      title: "Sesión 7 noviembre 2026: Teoría de Números I",
      description: "Teoremas principales.",
      type: "file" as const,
      viewLink: "material/Preparacion_Granada_2026_11_07.pdf"
    },
    {
      title: "Sesión 31 octubre 2026: Geometría I",
      description: "Problemas de cazar ángulos.",
      type: "file" as const,
      viewLink: "material/Preparacion_Granada_2026_10_31.pdf"
    },
    {
      title: "Sesión 24 octubre 2026: Álgebra I",
      description: "Problemas de polinomios e inducción.",
      type: "file" as const,
      viewLink: "material/Preparacion_Granada_2026_10_24.pdf"
    },
    {
      title: "Sesión 17 octubre 2026: Combinatoria",
      description: "Problemas de invariantes y coloración.",
      type: "file" as const,
      viewLink: "material/Preparacion_Granada_2026_10_17.pdf"
    },
    {
      title: "Sesión 10 octubre 2026: Introducción II",
      description: "Problemas de la sesión de estrategias comunes y técnicas de redacción de soluciones.",
      type: "file" as const,
      viewLink: "material/Preparacion_Granada_2026_10_10.pdf"
    },
    {
      title: "Sesión 10 octubre 2026: Presentación de problemas resueltos",
      description: "Resolución de los problemas 1–7 de la sesión (aritmética, sucesiones, sumatorios, geometría y productos infinitos).",
      type: "file" as const,
      viewLink: "material/Presentacion_2026_10_10.pdf"
    },
    {
      title: "Cómo redactar una solución",
      description: "Traducción al español del artículo de Art of Problem Solving sobre cómo escribir soluciones claras.",
      type: "file" as const,
      viewLink: "/redactar-solucion",
      internal: true
    },
    {
      title: "Sesión 3 octubre 2026: Introducción I",
      description: "Notación y fundamentos vistos en la primera sesión de preparación.",
      type: "file" as const,
      viewLink: "material/Preparacion_Granada_2026_10_03.pdf"
    }
  ];

  // Material del curso pasado: añade aquí las sesiones (PDFs en client/public/material/)
  // Material del curso pasado (PDFs en client/public/material/2025/)
  const sessions2025: TrainingItem[] = [
    {
      title: "Sesión 29 noviembre 2025: Teoría de Números",
      description: "Divisibilidad, congruencias, ecuaciones diofánticas y el teorema de Wilson.",
      type: "file" as const,
      viewLink: "material/2025/Preparacion_Granada_2025_11_29.pdf"
    },
    {
      title: "Sesión 22 noviembre 2025: Geometría",
      description: "Ángulos, cuadriláteros cíclicos y colinealidades de olimpiadas internacionales.",
      type: "file" as const,
      viewLink: "material/2025/Preparacion_Granada_2025_11_22.pdf"
    },
    {
      title: "Ecuaciones funcionales",
      description: "Enunciados de problemas de ecuaciones funcionales.",
      type: "file" as const,
      viewLink: "material/2025/Ecuaciones_Funcionales_Enunciados.pdf"
    },
    {
      title: "Sesión 15 noviembre 2025: Resultados útiles",
      description: "Desigualdades clásicas aplicadas a problemas de OME e IMO.",
      type: "file" as const,
      viewLink: "material/2025/Preparacion_Granada_2025_11_15.pdf"
    },
    {
      title: "Sesión 18 octubre 2025: Combinatoria",
      description: "Coloraciones e invariantes.",
      type: "file" as const,
      viewLink: "material/2025/Preparacion_Granada_2025_10_18.pdf"
    },
    {
      title: "Sesión 4 octubre 2025: Resolución de problemas",
      description: "Problemas variados de aritmética, álgebra, geometría y ecuaciones funcionales.",
      type: "file" as const,
      viewLink: "material/2025/Preparacion_Granada_2025_10_04.pdf"
    },
    {
      title: "Conjunto de problemas 6",
      description: "Hoja de problemas para practicar en casa, con soluciones.",
      type: "file" as const,
      viewLink: "material/2025/Set6_Preparacion_UGR.pdf",
      solutionsLink: "material/2025/Set6_Preparacion_UGR_Soluciones.pdf"
    },
    {
      title: "Conjunto de problemas 5",
      description: "Hoja de problemas para practicar en casa, con soluciones.",
      type: "file" as const,
      viewLink: "material/2025/Set5_Preparacion_UGR.pdf",
      solutionsLink: "material/2025/Set5_Preparacion_UGR_Soluciones.pdf"
    },
    {
      title: "Conjunto de problemas 4",
      description: "Hoja de problemas para practicar en casa, con soluciones.",
      type: "file" as const,
      viewLink: "material/2025/Set4_Preparacion_UGR.pdf",
      solutionsLink: "material/2025/Set4_Preparacion_UGR_Soluciones.pdf"
    },
    {
      title: "Problem Set 3",
      description: "Hoja de problemas (en inglés) para practicar en casa, con soluciones.",
      type: "file" as const,
      viewLink: "material/2025/Set3_Preparacion_UGR.pdf",
      solutionsLink: "material/2025/Set3_Preparacion_UGR_Soluciones.pdf"
    },
    {
      title: "Problem Set 2",
      description: "Hoja de problemas (en inglés) para practicar en casa, con soluciones.",
      type: "file" as const,
      viewLink: "material/2025/Set2_Preparacion_UGR.pdf",
      solutionsLink: "material/2025/Set2_Preparacion_UGR_Soluciones.pdf"
    },
    {
      title: "Problem Set 1",
      description: "Hoja de problemas (en inglés) para practicar en casa, con soluciones.",
      type: "file" as const,
      viewLink: "material/2025/Set1_Preparacion_UGR.pdf",
      solutionsLink: "material/2025/Set1_Preparacion_UGR_Soluciones.pdf"
    }
  ];

  const books: TrainingItem[] = [
    {
      title: "Euclidean Geometry in Mathematical Olympiads",
      description: "Libro de referencia en problemas de geometría olímpica.",
      type: "book" as const,
      viewLink: "https://web.evanchen.cc/geombook.html"
    },
    {
      title: "104 Number Theory Problems",
      description: "Problemas de teoría de números de nivel avanzado.",
      type: "book" as const,
      viewLink: "https://www.amazon.com/104-Number-Theory-Problems-Training/dp/0817645276?ie=UTF8&s=books&qid=1199806669&sr=8-1"
    },
    {
      title: "Problem-Solving Methods in Combinatorics",
      description: "Libro de problemas de combinatoria.",
      type: "book" as const,
      viewLink: "https://www.amazon.es/Problem-Solving-Methods-Combinatorics-Approach-Olympiad/dp/3034805969"
    },
    {
      title: "The standard dozen",
      description: "Desigualdades de uso común que deben saberse.",
      type: "file" as const,
      viewLink: "https://artofproblemsolving.com/articles/files/MildorfInequalities.pdf"
    },
    {
      title: "Putnam and Beyond",
      description: "Problemas de nivel avanzado que cubren varios temas.",
      type: "book" as const,
      viewLink: "https://mathematicalolympiads.wordpress.com/wp-content/uploads/2012/08/putnam-and-beyond.pdf"
    }
  ];

  const trainingFolders: MaterialFolder<TrainingItem>[] = [
    { id: 'curso-2026', title: 'Curso 2026–27', badge: '26–27', items: sessions2026 },
    { id: 'curso-2025', title: 'Curso 2025–26', badge: '25–26', items: sessions2025 },
    { id: 'libros', title: 'Bibliografía recomendada', badge: 'Libros', items: books, kind: 'books' },
  ];

  const videoLectures = [
    {
      title: "FunGeometry",
      description: "Un canal de YouTube de preparación de olimpiadas centrado en problemas de geometría.",
      type: "video" as const,
      viewLink: "https://youtube.com/@fungeometry?si=I2_Z13JJjMfL4zMO"
    },
    {
      title: "Dedekind Cuts",
      description: "Un canal de YouTube de preparación de olimpiadas matemáticas.",
      type: "video" as const,
      viewLink: "https://www.youtube.com/@dedekindcuts3589"
    },
    {
      title: "3Blue1Brown",
      description: "Canal de divulgación matemática con animaciones que dan intuición visual a conceptos de matemáticas.",
      type: "video" as const,
      viewLink: "https://www.youtube.com/@3blue1brown"
    }
  ];

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <h1 className="font-heading font-bold text-3xl text-foreground mb-6">Material de preparación</h1>
      
      <p className="text-muted-foreground mb-8">
        En esta sección encontrarás recursos y materiales para ayudarte a preparar la Olimpiada Matemática. Desde colecciones de problemas hasta guías teóricas y vídeos formativos, todos estos recursos están diseñados para desarrollar tu capacidad de resolución de problemas matemáticos.
      </p>
      
      {/* Problemas de olimpiadas */}
      <section className="mb-10">
        <h2 className="font-heading font-bold text-2xl text-foreground mb-4">Problemas de olimpiadas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {problemSets.map((item, index) => (
            <MaterialItem 
              key={index}
              title={item.title}
              description={item.description}
              type={item.type}
              downloadLink={item.downloadLink}
              viewLink={item.viewLink}
            />
          ))}
        </div>
      </section>
      
      {/* Material formativo */}
      <section className="mb-10">
        <h2 className="font-heading font-bold text-2xl text-foreground mb-4">Material formativo</h2>
        <MaterialFolders
          folders={trainingFolders}
          renderItem={(item) => (
            <MaterialItem
              title={item.title}
              description={item.description}
              type={item.type}
              downloadLink={item.downloadLink}
              viewLink={item.viewLink}
              internal={item.internal}
              solutionsLink={item.solutionsLink}
            />
          )}
        />
      </section>
      
      {/* Vídeos formativos */}
      <section className="mb-10">
        <h2 className="font-heading font-bold text-2xl text-foreground mb-4">Vídeos formativos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {videoLectures.map((item, index) => (
            <MaterialItem 
              key={index}
              title={item.title}
              description={item.description}
              type={item.type}
              viewLink={item.viewLink}
            />
          ))}
        </div>
      </section>
      
      {/* Recomendaciones */}
      <section className="bg-muted p-6 rounded-lg">
        <h2 className="font-heading font-bold text-xl mb-4">Recomendaciones para el estudio</h2>
        <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-4">
          <li>Comienza con problemas de nivel básico e intermedio antes de abordar los más avanzados.</li>
          <li>Practica regularmente, dedicando tiempo específico cada semana a resolver problemas.</li>
          <li>No te desanimes si no puedes resolver un problema. Los problemas olímpicos están diseñados para ser desafiantes.</li>
          <li>Forma grupos de estudio con otros estudiantes interesados para discutir enfoques y soluciones.</li>
          <li>Revisa las soluciones de problemas anteriores para aprender nuevas técnicas y estrategias.</li>
        </ul>
        <p className="text-muted-foreground">
          Estos materiales se actualizan periódicamente. Si tienes sugerencias o necesitas recursos adicionales, no dudes en contactar con el equipo organizador.
        </p>
      </section>
    </div>
  );
};

export default MaterialPage;
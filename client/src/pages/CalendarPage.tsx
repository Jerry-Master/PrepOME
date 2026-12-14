import React from 'react';
import { ExternalLink } from 'lucide-react';
import HashLink from '@/components/HashLink';

interface LinkProps {
  url: string;
  description: string;
  external: boolean;
}

// Componente para mostrar un evento del calendario
interface EventProps {
  date: string;
  title: string;
  description: string;
  location?: string;
  links?: LinkProps[];
  important?: boolean;
  idx?: string;
  speaker?: string;
}

const CalendarEvent: React.FC<EventProps> = ({ date, title, description, location, links, important = false, idx, speaker }) => {
  return (
    <div id={idx} className={`scroll-mt-20 border-l-4 ${important ? 'border-primary' : 'border-muted'} pl-4 py-4`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
        <h3 className="font-heading font-bold text-xl">{title}</h3>
        <span className={`text-sm font-medium ${important ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'} px-3 py-1 rounded-full mb-2 md:mb-0`}>
          {date}
        </span>
      </div>
      <p className="text-muted-foreground mb-2">{description}</p>
      {location && (
        <p className="text-sm text-muted-foreground">
          <span className="font-medium">Ubicación:</span> {location}
        </p>
      )}
      {links && links.map((link, i) => link.external ? (
        <a
          key={i}
          href={link.url} target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-primary hover:underline flex items-center"
        >
          {link.description}
          <ExternalLink size={12} className="ml-1" />
        </a>
      ) : (
        <HashLink
          key={i}
          to={link.url}
          className="text-sm text-primary hover:underline flex items-center"
        >
          {link.description}
        </HashLink>
      ))}
      {speaker && (
        <p className="text-sm text-muted-foreground text-right mt-2">
          <span className="font-medium">{/\sy\s|,/.test(speaker) ? 'Ponentes:' : 'Ponente:'}</span> {speaker}
        </p>
      )}
    </div>
  );
};

const CalendarPage: React.FC = () => {
  // Datos de los eventos
  const facultadCiencias = "Facultad de Ciencias UGR";
  const imag = "IMAG (Instituto de Matemáticas de la Universidad de Granada)";

  const events = [
    {
      date: '3 octubre 2026',
      title: 'Sesión de preparación: Introducción I',
      description: 'Notación y fundamentos: se introducirán las convenciones y bases necesarias para abordar los problemas olímpicos.',
      location: imag,
      important: false,
      speaker: 'Jose Pérez Cano y Pablo Morales Álvarez',
      links: [{
        url: 'material/Preparacion_Granada_2026_10_03.pdf',
        description: 'Material de la sesión (PDF)',
        external: true
      }]
    },
    {
      date: '10 octubre 2026',
      title: 'Sesión de preparación: Introducción II',
      description: 'Estrategias comunes y técnicas de redacción de soluciones.',
      location: imag,
      important: false,
      speaker: 'Antonio Fernández Vico',
      links: [
        {
          url: 'material/Preparacion_Granada_2026_10_10.pdf',
          description: 'Problemas de la sesión (PDF)',
          external: true
        },
        {
          url: 'material/Presentacion_2026_10_10.pdf',
          description: 'Presentación con los problemas resueltos (PDF)',
          external: true
        },
        {
          url: '/redactar-solucion',
          description: 'Cómo redactar una solución (artículo traducido)',
          external: false
        }
      ]
    },
    {
      date: '17 octubre 2026',
      title: 'Sesión de preparación: Combinatoria',
      description: 'Invariantes y coloración.',
      location: facultadCiencias,
      important: false,
      speaker: 'Jose Pérez Cano',
      links: [{
        url: 'material/Preparacion_Granada_2026_10_17.pdf',
        description: 'Problemas de la sesión (PDF)',
        external: true
      }]
    },
    {
      date: '24 octubre 2026',
      title: 'Sesión de preparación: Álgebra I',
      description: 'Polinomios e inducción.',
      location: facultadCiencias,
      important: false,
      speaker: 'Lucas Barroso Molina',
      links: [{
        url: 'material/Preparacion_Granada_2026_10_24.pdf',
        description: 'Problemas de la sesión (PDF)',
        external: true
      }]
    },
    {
      date: '31 octubre 2026',
      title: 'Sesión de preparación: Geometría I',
      description: '"Angle chasing".',
      location: imag,
      important: false,
      speaker: 'Nicolás López Funes',
      links: [{
        url: 'material/Preparacion_Granada_2026_10_31.pdf',
        description: 'Problemas de la sesión (PDF)',
        external: true
      }]
    },
    {
      date: '7 noviembre 2026',
      title: 'Sesión de preparación: Teoría de Números I',
      description: 'Teoremas principales.',
      location: facultadCiencias,
      important: false,
      speaker: 'Nicolás López Funes',
      links: [{
        url: 'material/Preparacion_Granada_2026_11_07.pdf',
        description: 'Problemas de la sesión (PDF)',
        external: true
      }]
    },
    {
      date: '14 noviembre 2026',
      title: 'Sesión de preparación: Álgebra II',
      description: 'Desigualdades.',
      location: facultadCiencias,
      important: false,
      speaker: 'Ivan Valero Terrón',
      links: [{
        url: 'material/Preparacion_Granada_2026_11_14.pdf',
        description: 'Problemas de la sesión (PDF)',
        external: true
      }, {
        url: 'https://artofproblemsolving.com/articles/files/MildorfInequalities.pdf',
        description: 'The standard dozen (PDF)',
        external: true
      }]
    },
    {
      date: '21 noviembre 2026',
      title: 'Sesión de preparación: Geometría II',
      description: 'Geometría computacional.',
      location: imag,
      important: false,
      speaker: 'Jose Pérez Cano',
      links: [{
        url: 'material/Preparacion_Granada_2026_11_21.pdf',
        description: 'Problemas de la sesión (PDF)',
        external: true
      }]
    },
    {
      date: '28 noviembre 2026',
      title: 'Sesión de preparación: Álgebra III',
      description: 'Ecuaciones funcionales.',
      location: facultadCiencias,
      important: false,
      speaker: 'Pedro Saavedra Ortiz',
      links: [{
        url: 'material/Preparacion_Granada_2026_11_28.pdf',
        description: 'Problemas de la sesión (PDF)',
        external: true
      }, {
        url: 'material/Ecuaciones-funcionales-Vademecum.pdf',
        description: 'Vademécum de ecuaciones funcionales (PDF)',
        external: true
      }]
    },
    {
      date: '12 diciembre 2026',
      title: 'Sesión de preparación: Resolución de problemas variados',
      description: 'Resolución de problemas variados combinando los temas vistos hasta el momento.',
      location: facultadCiencias,
      important: false,
      speaker: 'Víctor Manuel Ortiz Sotomayor',
      links: [{
        url: 'material/Preparacion_Granada_2026_12_12.pdf',
        description: 'Problemas de la sesión (PDF)',
        external: true
      }]
    },
    {
      date: '19 diciembre 2026',
      title: 'Sesión de preparación: Teoría de Números II',
      description: 'Residuos cuadráticos y "Lifting The Exponent lemma".',
      location: facultadCiencias,
      important: true,
      speaker: 'Jose Pérez Cano'
    },
    {
      date: '9 enero 2027',
      title: 'Simulacro de la fase local',
      description: 'Examen de práctica.',
      location: facultadCiencias,
      important: true
    },
    {
      date: '15 enero 2027',
      title: 'Fase local de la OME',
      description: 'Se convocará a todos los participantes.',
      links: [{
        url: "https://www.rsme.es/olimpiada-matematica-espanola/problemas-propuestos-y-resultados/",
        description: "Ver problemas años anteriores",
        external: true
      }],
      location: facultadCiencias,
      important: true,
      idx: "local"
    },
    {
      date: '29-31 enero 2027',
      title: 'Fase regional: Olimpiada Matemática Andaluza',
      description: 'La prueba consta de cuatro problemas a realizar en cuatro horas.',
      links: [{
        url: "https://web.ujaen.es/eventos/omatematica/oma/",
        description: "Ver edición anterior",
        external: true
      }],
      location: 'Cádiz / Jerez de la Frontera (Cádiz)',
      important: true,
      idx: "autonomico"
    },
    {
      date: '11-14 marzo 2027',
      title: 'Fase nacional de la OME',
      description: 'Al igual que en la fase local se compone de dos exámenes de tres problemas que deberán resolverse en tres horas y media cada uno.',
      location: 'Sede por confirmar',
      links: [{
        url: "http://ome2025.uniovi.es/",
        description: "Ver edición anterior",
        external: true
      }],
      important: true,
      idx: "nacional"
    }
  ];

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <h1 id="calendario" className="font-heading font-bold text-3xl text-foreground mb-6">Calendario Olimpiada Matemática 2026-2027</h1>

      <p className="text-muted-foreground mb-8">A continuación, presentamos las fechas más importantes relacionadas con la Olimpiada Matemática para el curso 2026-2027. Las fechas exactas pueden estar sujetas a pequeñas variaciones, que serán comunicadas con antelación.</p>
      
      <div className="grid grid-cols-1 gap-y-6 mb-12">
        {events.map((event, index) => (
          <CalendarEvent 
            key={index}
            date={event.date}
            title={event.title}
            description={event.description}
            location={event.location}
            links={event.links}
            important={event.important}
            idx={event.idx}
            speaker={event.speaker}
          />
        ))}
      </div>
      
      <div className="bg-muted p-6 rounded-lg">
        <h2 className="font-heading font-bold text-xl mb-4">Información adicional</h2>
        <ul className="list-disc pl-5 text-muted-foreground space-y-2 mb-4">
          <li>Las fechas específicas de la Fase Local pueden variar ligeramente según la comunidad autónoma.</li>
          <li>La participación en la Fase Nacional está sujeta a los criterios de selección establecidos por cada comunidad autónoma.</li>
          <li>La selección para la Olimpiada Internacional se realizará entre los finalistas de la Fase Nacional.</li>
        </ul>
        <p className="text-muted-foreground">Para cualquier duda relacionada con las fechas y ubicaciones, por favor contacta con la organización a través del <a href="mailto:joseperez2000@hotmail.es" className="text-primary hover:underline">correo electrónico</a> o el formulario de contacto.</p>
      </div>
    </div>
  );
};

export default CalendarPage;

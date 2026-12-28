import { jobExperience, type JobExperience } from "./work-experience"

const labels: Record<string, string> = {
  "Senior Frontend Software Engineer": "Ingeniero de software sénior (frontend)",
  "Manager of Software Development": "Gerente de desarrollo de software",
  "Senior Full-Stack Software Engineer": "Ingeniero de software sénior (full stack)",
  "Full Stack Engineer - Consultant": "Ingeniero full stack (consultor)",
  "Full Stack Engineer": "Ingeniero full stack",
  "Full-Time, Remote": "Tiempo completo, remoto",

  "CMG Website": "Sitio web de CMG",
  "Company Site": "Sitio web de la empresa",
  "Product Site": "Sitio web del producto",
  "Wordpress Plugins": "Plugins de WordPress",
  "Calypso Repository": "Repositorio de Calypso",
  "Nimbus9 Website": "Sitio web de Nimbus9",
  "Zigbee Protocol": "Protocolo Zigbee",
  "ADR Protocol": "Protocolo ADR",
  "Cuanto App": "Aplicación de Cuanto",
}

const months: Record<string, string> = {
  January: "enero",
  February: "febrero",
  March: "marzo",
  April: "abril",
  May: "mayo",
  June: "junio",
  July: "julio",
  August: "agosto",
  September: "septiembre",
  October: "octubre",
  November: "noviembre",
  December: "diciembre",
}

function periodEs(period: string) {
  return period
    .split(" - ")
    .map((date) => {
      if (date === "Present") return "actualidad"
      const [month, year] = date.split(" ")
      return months[month] && year ? `${months[month]} de ${year}` : date
    })
    .join(" – ")
}

// Keep the original GitHub title and inline link together, even if the bullets move.
function pullRequest(id: number) {
  const marker = `PR #${id}:`
  for (const { achievements } of jobExperience) {
    const entry = achievements.find((text) => text.includes(marker))
    if (entry) return entry.slice(entry.indexOf(marker))
  }
  throw new Error(`Missing PR #${id} in the English work history`)
}

const achievementsEs: Record<JobExperience["company"], JobExperience["achievements"]> = {
  "Capital Markets Gateway": [
    "Desarrollo nuevas funciones y doy mantenimiento a las distintas plataformas de CMG que usan los inversionistas institucionales y los bancos de inversión. Aprendí en poco tiempo cómo funcionan los mercados de renta variable (ECM). Eso me permitió trabajar con autonomía, cumplir con la normativa financiera y mantener el rendimiento que exigen los bancos de primer nivel.",
    "Diseñé un sistema de seguimiento de certificados de cumplimiento para que los bancos puedan verificar sus relaciones con otras instituciones y evitar infracciones. Desarrollé un frontend que se puede ampliar para manejar distintos tipos de certificados e instrumentos financieros, lo que permitió incorporar nuevos clientes.",
    "Trabajé con nuevos equipos de distintas áreas para adaptar el frontend de varias aplicaciones a los cambios en la normativa. Entregué todos los ajustes una semana antes de que vencieran los plazos regulatorios.",
    "Creé una ventana modal reutilizable para evitar errores en los pasos críticos de una transacción financiera. La ventana permite configurar el proceso de confirmación. Identifiqué qué otros equipos podían aprovecharla y así reduje el trabajo duplicado en varios productos.",
  ],
  "WordPress.com - Automattic": [
    "Trabajé en la infraestructura de la tienda de plugins de WordPress.com con un equipo distribuido entre América, Europa, Medio Oriente, África y Asia-Pacífico. Organicé el traspaso de los PR entre regiones. Desarrollé un buscador adaptable a distintos tamaños de pantalla e implementé la navegación por categorías, entre otras mejoras que ayudaron a millones de usuarios a encontrar plugins.",
    `Me inspiré en el diseño de Airbnb para crear un selector de categorías que se ajusta al tamaño de la pantalla tanto en computadoras como en celulares. Con él, millones de usuarios de WordPress podían explorar la tienda y encontrar plugins con más facilidad. ${pullRequest(63592)}`,
    `Refactoricé los componentes de la tienda de forma sistemática y reduje en un 77% la complejidad del componente principal del explorador de plugins. Eso facilitó el mantenimiento del código y agilizó el desarrollo. ${pullRequest(66668)}`,
    `Escribí scripts en SQL y JavaScript para entender qué buscaban los usuarios en la tienda. El análisis ayudó a mejorar la experiencia de búsqueda y a optimizar las consultas más frecuentes para que fuera más fácil encontrar plugins. ${pullRequest(64529)}`,
    `Refactoricé el componente de búsqueda que compartían varias secciones de WordPress.com. Hice que la búsqueda se ejecutara al presionar Enter, lo que simplificó el uso del buscador en toda la plataforma. ${pullRequest(62573)}`,
  ],
  "Nimbus9, Inc. - Cloud Team": [
    "Dirigí equipos de desarrollo en Panamá y Colombia que trabajaban en una plataforma empresarial de IoT para automatizar edificios inteligentes. Apliqué prácticas modernas de desarrollo al software que controla la iluminación, la climatización (HVAC) y los sistemas de energía en instalaciones críticas, entre ellas las del sector aeroespacial.",
    "Estudié la especificación completa de Zigbee y diseñé e implementé la integración del protocolo. Creé servicios en la nube que convertían los mensajes de las pasarelas de hardware en flujos de datos en tiempo real entre los microservicios, MongoDB y las interfaces de usuario conectadas por WebSockets.",
    "Diseñé e implementé la integración del protocolo de respuesta automatizada a la demanda (ADR) tras estudiar su especificación completa. Con ella, los edificios inteligentes podían ayudar a equilibrar la carga de la red eléctrica. Establecí la comunicación bidireccional entre los servidores ADR escritos en C++ y los servicios en la nube para mantener sincronizados en tiempo real el frontend, el backend y los dispositivos IoT.",
    "Centralicé la lógica de negocio en módulos de Redux y paquetes internos de npm. También creé una biblioteca de componentes de interfaz y la documenté en Storybook. Con ese trabajo aumenté en un 70% la velocidad de desarrollo de nuevas funciones y agilicé el despliegue de interfaces para edificios inteligentes.",
    "Establecí un proceso de aseguramiento de la calidad con revisiones de código y trabajo en sprints. También definí cómo automatizar las pruebas unitarias, de integración y visuales. Esas prácticas cambiaron la forma de trabajar del equipo de ingeniería y facilitaron su crecimiento en distintos países.",
    "Migré todo el frontend de Angular 1 a React y modernicé la arquitectura de la interfaz sin interrumpir las operaciones críticas de los edificios inteligentes, la gestión de los dispositivos IoT ni el funcionamiento de los sistemas de los clientes.",
  ],
  "Nimbus9, Inc.": [
    "Diseñé y desarrollé el sistema completo para poner en marcha los dispositivos IoT en edificios inteligentes. Creé una aplicación para iPad que escaneaba códigos QR, permitía crear una lista de direcciones MAC autorizadas y detectaba los dispositivos en tiempo real. Con ella reduje en un 75% el tiempo de puesta en marcha.",
    "Implementé un proceso de aprovisionamiento de dispositivos en tiempo real que conectaba la interfaz móvil en React Native con los microservicios de la pasarela JenNet-IP y la infraestructura en la nube. Automaticé el registro de los dispositivos con actualizaciones de estado por WebSocket y confirmaciones de conexión a la red.",
    "Hice recomendaciones sobre la arquitectura y la implementación que influyeron en la estrategia de desarrollo de la plataforma. La empresa reconoció mi capacidad para dirigir al equipo y luego me ascendió a gerente de desarrollo de software.",
  ],
  "Various Clients": [
    "Desarrollé un panel de transacciones financieras para el lanzamiento del producto mínimo viable (MVP) de Cuanto, una startup de tecnología financiera respaldada por Y Combinator (YC). El panel permitía recargar la billetera digital con efectivo de forma segura.",
    "Implementé el renderizado selectivo del lado del servidor con Node.js y Puppeteer para una red social de lectores con sede en Londres. Optimicé el sitio para los buscadores (SEO) sin cambiar la experiencia de la aplicación de una sola página (SPA) en React.",
    "Cuando dejé la consultoría para buscar oportunidades en startups, me tomé un tiempo sabático para dedicarme a mi desarrollo personal y pensar en el rumbo de mi carrera.",
  ],
  "Revelry Labs": [
    "Con Ruby on Rails, JSONAPI Resources y React, desarrollé plataformas para que las empresas pudieran administrar sus franquicias y captar clientes potenciales.",
    "Creé una campaña interactiva para promocionar las estaciones de trabajo de HP. Añadí animaciones en 3D y efectos avanzados de paralaje que se activaban al desplazarse por la página. También optimicé la carga del contenido multimedia.",
    "Desarrollé una aplicación móvil en React Native para una bolera. La conecté al hardware con Node.js para controlar tanto las máquinas que colocan los pinos como la mecánica del juego.",
    "Para Hyatt, desarrollé una aplicación full stack con React y Redux que consumía varias API privadas. Usé datos simulados para crear los componentes de la interfaz y acelerar la entrega de nuevas funciones.",
  ],
}

export const jobExperienceEs: JobExperience[] = jobExperience.map((job) => ({
  ...job,
  title: labels[job.title] ?? job.title,
  period: periodEs(job.period),
  type: labels[job.type] ?? job.type,
  achievements: achievementsEs[job.company] ?? job.achievements,
  links: job.links.map((link) => ({ ...link, text: labels[link.text] ?? link.text })),
}))

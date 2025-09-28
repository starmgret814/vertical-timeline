import { VerticalTimeline } from "@/components/vertical-timeline";

const timelineEvents = [
  {
    id: "1",
    title: "Registra entradas",
    number: "01",
    description:
      "Controla el ingreso de vehículos registrando placa, hora y categoría. Toda la información queda guardada para una gestión ágil y organizada.",
    video: "/videos/Entradas.webm",
  },
  {
    id: "2",
    title: "Controla salidas",
    number: "02",
    description:
      "Registra cada salida de manera sencilla y precisa, asegurando cobros exactos de forma automática y ofreciendo una experiencia segura y confiable al cliente.",
    video: "/videos/Salidas.webm",
  },
  {
    id: "3",
    title: "Gestiona categorías",
    number: "03",
    description:
      "Configura tipos de vehículos con tarifas personalizadas. Adapta el sistema a autos, motos u otros, aplicando precios diferenciados al instante.",
    video: "/videos/Categorias.webm",
  },
  {
    id: "4",
    title: "Crea y gestiona usuarios",
    number: "04",
    description:
      "Asigna roles y permisos a cada usuario para garantizar seguridad. Mantén control sobre quién accede al sistema y organiza mejor tu operación.",
    video: "/videos/Usuarios.webm",
  },
  {
    id: "5",
    title: "Revisa reportes detallados",
    number: "05",
    description:
      "Genera reportes en tiempo real de ingresos, salidas y recaudación. Obtén una visión clara del negocio y toma decisiones basadas en datos.",
    video: "/videos/Reportes.webm",
  },
  {
    id: "6",
    title: "Genera graficos estadísticos",
    number: "06",
    description:
      "Visualiza el rendimiento de tu negocio con gráficos claros. Analiza tendencias y patrones para optimizar operaciones y maximizar ganancias.",
    video: "/videos/Estadisticas.webm",
  },
  {
    id: "7",
    title: "Cierra caja fácilmente",
    number: "07",
    description:
      "Al finalizar el turno, selecciona un rango de horas y obtén un resumen de ingresos totales e individuales, llevando las cuentas de forma simple y precisa.",
    video: "/videos/CierreDeCaja.webm",
  },
  {
    id: "8",
    title: "Ajusta el sistema",
    description:
      "Configura datos de la empresa, activa o desactiva el monto inicial, gestiona turnos de tarifas y define los tipos de pago según tus necesidades.",
    video: "/videos/Ajustes.webm",
    number: "08",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto py-16">
        <div className="text-center mb-16"></div>
        <VerticalTimeline events={timelineEvents} />
      </div>
    </main>
  );
}

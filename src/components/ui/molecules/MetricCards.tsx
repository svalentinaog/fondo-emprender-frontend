import {
  CardDashboard,
  CardDashHeader,
  CardDashBody,
} from "@components/ui/molecules/CardDashboard";
import { Check } from "@components/ui/atoms/icons";
import { Typography } from "@components/ui/atoms/Typography";
import { StepIndicator } from "@components/ui/atoms/StepIndicator";

// 1. Datos de metrias del figma
const metrics = [
  {
    id: "total-visits",
    title: "Visitas totales",
    value: "12.5k",
    description: "En los últimos 30 días",
  },
  {
    id: "nuevas-convocatorias",
    title: "Nuevas convocatorias",
    value: "8",
    description: "Activas actualmente",
  },
  {
    id: "paginas-activas",
    title: "Páginas activas",
    value: "24",
    description: "Publicadas en el portal",
  },
];

export const MetricCards = () => {
  return (
    // Contenedor grid de métricas
    <div className="grid grid-cols-1 md:grid-cols-3 gap-24 w-full">
      {/* Por cada métrica, renderizar una tarjeta (CardDashboard) */}
      {metrics.map((item) => (
        <CardDashboard key={item.id}>
          {/* Header de la tarjeta */}
          <CardDashHeader>
            <Typography variant="h3">{item.title}</Typography>
          </CardDashHeader>

          {/* Body de la tarjeta */}
          <CardDashBody className="flex flex-wrap items-center gap-16">
            <StepIndicator
              variant="Secondary"
              type="icon"
              state="Default"
              icon={<Check />}
            />

            {/* Contenido de la métrica */}
            <div className="flex flex-col">
              <Typography variant="h2">{item.value}</Typography>
              <Typography variant="body1">{item.description}</Typography>
            </div>
          </CardDashBody>
        </CardDashboard>
      ))}
    </div>
  );
};

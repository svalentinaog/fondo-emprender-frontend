import { forwardRef } from "react";
import { Button } from "@components/ui/atoms/Button";
import {
  CardDashboard,
  CardDashHeader,
  CardDashBody,
  CardDashFooter,
} from "@components/ui/molecules/CardDashboard";
import { ArrowRight, User } from "../atoms/icons";
import { UserInfo } from "../molecules/UserInfo";
import { Typography } from "../atoms/Typography";

interface EntrepreneurProfileCardProps extends React.ComponentProps<
  typeof CardDashboard
> {}

export const EntrepreneurProfileCard = forwardRef<
  HTMLDivElement,
  EntrepreneurProfileCardProps
>(({ className = "", ...props }, ref) => {
  // Datos de referencia para el perfil de emprendedor.
  const entrepreneurData = {
    name: "Freddy Gomez G.",
    role: "Emprendedor",
    avatarUrl: "/avatar-prueba.jpg",
    idNumber: "1.122.344.566",
    email: "freddy.gomez@email.com",
    phone: "300 123 4567",
    department: "Valle del Cauca",
    city: "Cali",
    status: "Registrado",
  };

  // Estilo común para los iconos de datos
  const iconBaseClasses = "w-24 h-24 text-content-primary shrink-0";

  return (
    // 3. Molécula Contenedora Principal
    <CardDashboard ref={ref} className={`${className}`} {...props}>
      {/* --- 4. HEADER (Siguiendo CardDashHeader de Figma) --- */}
      <CardDashHeader className="flex flex-wrap items-center justify-between gap-16 px-24 py-16">
        <UserInfo
          size="small"
          src={entrepreneurData.avatarUrl}
          alt={entrepreneurData.name}
          title={entrepreneurData.name}
          description={entrepreneurData.role}
        />

        {/* Átomo Button.tsx - Variante Primary con Icono a la derecha. */}
        <Button variant="Primary" iconRight={<ArrowRight />}>
          Editar mis datos
        </Button>
      </CardDashHeader>

      {/* --- 5. BODY (Siguiendo CardDashBody de Figma) --- */}
      <CardDashBody className="px-24 py-16 flex-1">
        <ul className="flex flex-col gap-12 text-sm text-content-primary">
          {/* Lista de Datos Personales */}
          <li className="flex items-center gap-8">
            <User className={iconBaseClasses} />
            <Typography variant="body1">
              <Typography variant="body2">Número de identidad:</Typography>
              {entrepreneurData.idNumber}
            </Typography>
          </li>
          <li className="flex items-center gap-8">
            {/* Pendiente: crear icono de correo electrónico */}
            📩
            <Typography variant="body1">
              <Typography variant="body2">Correo electrónico:</Typography>
              {entrepreneurData.email}
            </Typography>
          </li>

          <li className="flex items-center gap-8">
            {/* Pendiente: crear icono de teléfono */}
            📞
            <Typography variant="body1">
              <Typography variant="body2">Teléfono:</Typography>
              {entrepreneurData.phone}
            </Typography>
          </li>

          <li className="flex items-center gap-8">
            {/* Pendiente: crear icono de departamento */}
            📍
            <Typography variant="body1">
              <Typography variant="body2">Departamento:</Typography>
              {entrepreneurData.department}
            </Typography>
          </li>

          <li className="flex items-center gap-8">
            {/* Pendiente: crear icono de ciudad */}
            📍
            <Typography variant="body1">
              <Typography variant="body2">Ciudad:</Typography>
              {entrepreneurData.city}
            </Typography>
          </li>
        </ul>
      </CardDashBody>

      {/* --- 6. FOOTER (Siguiendo CardDashFooter de Figma) --- */}
      <CardDashFooter className="px-24 py-16 flex items-center justify-between border-t border-border-default ">
        <Typography variant="body1">Estado:</Typography>

        {/* Badge 🚨QUEMADO por el momento para el ejemplo (Proximamente Badge.tsx) */}
        <div className="inline-flex items-center gap-8 px-12 py-4 border border-border-default rounded-80 bg-neutral-50 shadow-inner">
          <div className="w-8 h-8 rounded-full bg-semantic-info-main block"></div>
          <Typography variant="body2">{entrepreneurData.status}</Typography>
        </div>
      </CardDashFooter>
    </CardDashboard>
  );
});

EntrepreneurProfileCard.displayName = "EntrepreneurProfileCard";

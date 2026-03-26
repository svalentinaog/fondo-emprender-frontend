"use client"; // aca es Necesario porque useTranslation usa el estado de React

import { useTranslation } from "react-i18next";
import { Button } from "@components/ui/atoms/Button";
import { Input } from "@components/ui/atoms/Input";
import { Select } from "@components/ui/atoms/Select";
import { Calendar } from "@components/ui/atoms/Calendar";
import {
  ArrowLeft,
  ArrowRight,
  Settings,
  User,
  CalendarIcon,
  Eye,
} from "@components/ui/atoms/icons";
import { Typography } from "@components/ui/atoms/Typography";
import { Container } from "@components/layout/Container";
import { EntrepreneurProfileCard } from "@components/ui/organisms/EntrepreneurProfileCard";
import { MetricCards } from "@/src/components/ui/molecules/MetricCards";

const Home = () => {
  // Extraemos la función de TEXTOS 😁
  const { t } = useTranslation("common");

  return (
    <main className="min-h-screen bg-neutral-50">
      {/* Acá el fondo puede ir a 100% 👇*/}
      <section className="w-full bg-interaction-default-main">
        {/* pero el contenido lo dejamos "encerrado" a 1440px 👇*/}
        <Container className="py-24">
          <Typography variant="h4" className="text-content-inverse">
            {/* texto quemado para el ejemplo (pero recurden no quemarlos) 👇*/}
            Ejemplo: sección con fondo full-width y de limitación de ancho
            (1440px)
          </Typography>
        </Container>
      </section>

      <section className="p-24 flex items-center justify-center">
        <Container>
          <div className="bg-white p-32 rounded-16 shadow-lg border border-interaction-default-light w-full grid grid-cols-1 lg:grid-cols-1 gap-24">
            {/* ============================== */}
            {/* COLUMNA 1: PRUEBAS DE BOTONES  */}
            {/* ============================== */}
            <div className="flex flex-col items-center space-y-12 border-r border-neutral-100 pr-12">
              <Typography variant="body1" className="mb-4">
                {/* texto quemado para el ejemplo (pero recurden no quemarlos) 👇*/}
                Button.tsx
              </Typography>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  variant="Primary"
                  iconRight={<Settings />}
                  iconLeft={<CalendarIcon />}
                >
                  {t("button.primary")}
                </Button>

                <Button variant="Primary" iconRight={<ArrowRight />} />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  variant="Secondary"
                  iconLeft={<ArrowLeft />}
                  iconRight={<ArrowRight />}
                >
                  {t("button.secondary")}
                </Button>
                <Button variant="Secondary" iconRight={<ArrowRight />} />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  variant="Tertiary"
                  iconLeft={<ArrowLeft />}
                  iconRight={<ArrowRight />}
                >
                  {t("button.tertiary")}
                </Button>
                <Button variant="Tertiary" iconRight={<ArrowRight />} />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  variant="Quaternary"
                  iconLeft={<ArrowLeft />}
                  iconRight={<ArrowRight />}
                >
                  {t("button.quaternary")}
                </Button>
                <Button variant="Quaternary" iconRight={<ArrowRight />} />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  variant="Success"
                  iconLeft={<Eye />}
                  iconRight={<ArrowRight />}
                >
                  {t("button.success")}
                </Button>
                <Button variant="Success" iconRight={<ArrowRight />} />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  variant="Warning"
                  iconLeft={<ArrowLeft />}
                  iconRight={<ArrowRight />}
                >
                  {t("button.warning")}
                </Button>
                <Button variant="Warning" iconRight={<ArrowRight />} />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  variant="Danger"
                  iconLeft={<ArrowLeft />}
                  iconRight={<ArrowRight />}
                >
                  {t("button.danger")}
                </Button>
                <Button variant="Danger" iconRight={<ArrowRight />} />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  variant="Info"
                  iconLeft={<ArrowLeft />}
                  iconRight={<ArrowRight />}
                >
                  {t("button.info")}
                </Button>
                <Button variant="Info" iconRight={<ArrowRight />} />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  variant="Primary"
                  disabled
                  iconLeft={<ArrowLeft />}
                  iconRight={<ArrowRight />}
                >
                  {t("button.disabled")}
                </Button>
                <Button variant="Primary" disabled iconRight={<ArrowRight />} />
              </div>
            </div>

            {/* ============================== */}
            {/* COLUMNA 2: PRUEBAS DE INPUTS   */}
            {/* ============================== */}
            <div className="flex flex-col space-y-12 pl-12">
              <Typography variant="h2" className="mb-4 text-center">
                Input.tsx / Select.tsx / Calendar.tsx
              </Typography>

              <div className="flex flex-col gap-8">
                <Typography
                  variant="caption"
                  weight="bold"
                  className="text-center"
                >
                  {/* texto quemado para el ejemplo (pero recurden no quemarlos) 👇*/}
                  Type=Text
                </Typography>

                <Input
                  placeholder={t("input.placeholder.name")}
                  iconLeft={<User />}
                />
              </div>

              <div className="flex flex-col gap-8">
                <Typography
                  variant="caption"
                  weight="bold"
                  className="text-center"
                >
                  {/* texto quemado para el ejemplo (pero recurden no quemarlos) 👇*/}
                  Type=Password
                </Typography>

                <Input
                  type="password"
                  placeholder={t("input.placeholder.password")}
                />
              </div>

              <div className="flex flex-col gap-8">
                <Typography
                  variant="caption"
                  weight="bold"
                  className="text-center"
                >
                  {/* texto quemado para el ejemplo (pero recurden no quemarlos) 👇*/}
                  Type=Calendar
                </Typography>

                <Calendar placeholder={t("input.placeholder.date")} />
              </div>

              <div className="flex flex-col gap-8">
                <Typography
                  variant="caption"
                  weight="bold"
                  className="text-center"
                >
                  {/* texto quemado para el ejemplo (pero recurden no quemarlos) 👇*/}
                  Type=Select
                </Typography>

                <Select
                  placeholder={t("input.placeholder.select")}
                  iconLeft={<User />}
                />
              </div>
            </div>

            {/* ============================== */}
            {/* COLUMNA 3: PRUEBAS DE CARD DASHBOARD  */}
            {/* ============================== */}
            <div className="flex flex-col gap-12">
              <Typography variant="h1" className="mb-4 text-center">
                EntrepreneurProfileCard.tsx
              </Typography>
              <Typography variant="h2" className="mb-4 text-center">
                MetricCards.tsx
              </Typography>
              <EntrepreneurProfileCard />
              <MetricCards />
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default Home;

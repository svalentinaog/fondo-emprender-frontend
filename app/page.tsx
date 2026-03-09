"use client"; // Necesario porque useTranslation usa el estado de React

import { useTranslation } from "react-i18next";
import { Button } from "@/src/components/ui/atoms/Button";
import { Input } from "@/src/components/ui/atoms/Input";
import { Select } from "@/src/components/ui/atoms/Select";
import { Calendar } from "@/src/components/ui/atoms/Calendar";
import { ArrowLeft, ArrowRight, User } from "@/src/components/ui/icons";

export default function Home() {
  // Extraemos la función de TEXTOS 😁
  const { t } = useTranslation("common");

  return (
    <main className="min-h-screen bg-neutral-50 p-24 flex items-center justify-center">
      <div className="bg-white p-32 rounded-16 shadow-lg border border-interaction-default-light max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* ============================== */}
        {/* COLUMNA 1: PRUEBAS DE BOTONES  */}
        {/* ============================== */}
        <div className="flex flex-col items-center space-y-12 border-r border-neutral-100 pr-12">
          <h2 className="text-2xl font-bold text-content-primary mb-4">
            Button.tsx
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="Primary"
              iconLeft={<ArrowLeft />}
              iconRight={<ArrowRight />}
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
              iconLeft={<ArrowLeft />}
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
          <h2 className="text-2xl font-bold text-content-primary mb-4 text-center">
            Input.tsx / Select.tsx / Calendar.tsx
          </h2>

          <div className="flex flex-col gap-8">
            <span className="text-sm font-bold text-content-secondary text-center">
              Type=Text
            </span>

            <Input
              placeholder={t("input.placeholder.name")}
              iconLeft={<User />}
            />
          </div>

          <div className="flex flex-col gap-8">
            <span className="text-sm font-bold text-content-secondary text-center">
              Type=Password
            </span>

            <Input
              type="password"
              placeholder={t("input.placeholder.password")}
            />
          </div>

          <div className="flex flex-col gap-8">
            <span className="text-sm font-bold text-content-secondary text-center">
              Type=Calendar
            </span>

            <Calendar placeholder={t("input.placeholder.date")} />
          </div>

          <div className="flex flex-col gap-8">
            <span className="text-sm font-bold text-content-secondary text-center">
              Type=Select
            </span>

            <Select
              placeholder={t("input.placeholder.select")}
              iconLeft={<User />}
            />
          </div>
        </div>
      </div>
    </main>
  );
}

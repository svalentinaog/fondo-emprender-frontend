# Frontend Architecture Guide

Este documento resume algunas de las decisiones técnicas principales que se tomaron al construir la arquitectura del frontend.  
La idea es dejar claro **qué se hizo y por qué**, para que cualquier persona del equipo pueda entender fácilmente cómo está pensado el proyecto.

---

## Style Dictionary y Design Tokens 🎨

Uno de los objetivos principales del proyecto fue mantener **alineados el diseño y el desarrollo**.

Para lograrlo se adoptó un enfoque basado en **Design Tokens**, donde valores como:

- colores
- tipografías
- radios de borde
- spacing

se definen primero en **Figma** y luego se exportan como tokens.

Estos tokens son procesados por **Style Dictionary**, que se encarga de transformarlos automáticamente en variables que el proyecto puede consumir desde Tailwind.

Esto nos permite mantener una **única fuente de verdad (Single Source of Truth)** para los estilos del sistema.

### ¿Qué ventajas tiene?

**Escalabilidad**

Si el manual de marca cambia (por ejemplo el color primario), solo es necesario actualizar los tokens.  
Style Dictionary recompila los estilos y la plataforma completa se actualiza.

**Sin duplicación de estilos**

No es necesario buscar y reemplazar valores manualmente en CSS o Tailwind.

**Diseño y código sincronizados**

Los valores utilizados en el código provienen directamente de los tokens definidos en Figma.

**Mantenimiento a largo plazo**

Los estilos se gestionan como configuración del sistema y no como valores dispersos en el código.

### Mantenimiento evolutivo 🔄

Cuando el equipo de diseño actualiza el manual de marca en **Figma**, el sistema de tokens permite que el cambio se refleje en toda la plataforma con un proceso muy simple.

En lugar de modificar estilos manualmente en el código, el flujo consiste únicamente en actualizar los tokens y recompilarlos.

### Paso 1: Reemplazar los archivos fuente

El equipo de diseño exporta la nueva versión de los tokens:

- `Primitives.json`
- `Semantics.json`
- `Components.json`

El equipo de desarrollo debe **reemplazar los archivos anteriores** dentro de la carpeta de tokens del proyecto, por ejemplo:

```
src/styles/tokens/
```

### Paso 2: Recompilar los tokens

Para que el proyecto absorba los nuevos valores, se debe ejecutar el siguiente comando en la raíz del proyecto:

```bash
npm run tokens:build
```

Este script ejecuta internamente:

```bash
style-dictionary build --config style-dictionary.config.ts
```

Durante este proceso Style Dictionary:

- lee los archivos .json
- resuelve referencias entre tokens
- genera automáticamente las variables de SASS
- genera el tema de Tailwind

Una vez finalizado el proceso, toda la interfaz de la plataforma reflejará los nuevos estilos sin necesidad de modificar ningún componente .tsx.

### Automatización del proceso

Para asegurar que el entorno siempre esté sincronizado con los tokens más recientes, el archivo package.json incluye los siguientes hooks:

```json
"predev": "npm run tokens:build",
"prebuild": "npm run tokens:build"
```

Esto significa que los tokens se recompilan automáticamente cuando:

- se inicia el servidor de desarrollo (npm run dev)
- se genera el build de producción (npm run build)

De esta forma se garantiza que el código siempre esté alineado con el diseño.

### Referencias

Style Dictionary
https://styledictionary.com/

Design Tokens – W3C Community Group
https://www.w3.org/community/design-tokens/

---

## Sistema de Componentes 🧱

La construcción del sistema de componentes sigue la metodología **Atomic Design**, que propone construir interfaces a partir de piezas pequeñas y reutilizables.

Además se aplicó el principio de **separación de responsabilidades**, lo que permite que los componentes sean más flexibles y fáciles de mantener.

### Componentes base (Átomos)

Los componentes base como:

- Button
- Input
- Icon
- Badge

se diseñaron para ser **lo más simples posible**, encargándose únicamente de la parte visual e interactiva.

Por ejemplo, el componente `Input` representa solo la **caja de entrada de datos**.

No incluye directamente:

- label
- mensajes de error
- textos de ayuda

Esto permite reutilizarlo en distintos contextos, como por ejemplo:

- un buscador en el header
- un campo de formulario
- filtros en tablas

### Componentes compuestos (Moléculas)

Cuando se necesita contexto adicional, el `Input` se envuelve dentro de componentes más complejos.

Por ejemplo:

El componente `FormField` actúa como una Molécula. Toma el átomo puro (`Input`) y lo envuelve, añadiéndole un `<label>` en la parte superior y un mensaje de error o texto de ayuda en la parte inferior.

De esta forma, el Átomo se mantiene genérico y reutilizable, pero la Molécula resuelve la necesidad específica de un formulario interactivo.

![alt text](image.png)

## Gestión de Textos Estáticos (i18next) 📖

Aunque la plataforma de Fondo Emprender operará exclusivamente en español, se implementó **i18next** como una herramienta de arquitectura, no como un traductor convencional.

La decisión técnica fue utilizarlo como un **Gestor de Contenidos Estático**.

Esto significa que todos los textos de la interfaz (botones, placeholders, etiquetas, mensajes de error) se extraen de los componentes `.tsx` y se centralizan en un archivo `.json` (diccionario de la aplicación).

### ¿Qué ventajas tiene?

**Mantenimiento Centralizado**

Evitamos el antipatrón de "Buscar y Reemplazar". Si el equipo directivo solicita cambiar un texto (ej. de "Registrarse" a "Crear cuenta de emprendedor"), no es necesario buscar en 30 pantallas distintas. Se modifica en el archivo JSON y el cambio se refleja en toda la plataforma al instante.

**Código limpio y legible**

Al no tener párrafos de texto "quemados" (hardcodeados) dentro de los componentes de React, los archivos `.tsx` quedan mucho más cortos y enfocados puramente en la lógica y la interfaz.

**Facilita la auditoría de UX Writing**

Permite a los equipos de diseño y comunicaciones revisar todo el "tono de voz" y los copys de la plataforma revisando un único documento estructurado, sin necesidad de navegar por el código fuente.

**Escalabilidad a futuro**

Si en algunos años los requerimientos gubernamentales exigen soporte para lenguas nativas o inglés para inversionistas, la arquitectura ya está preparada a costo cero. No habrá que reescribir la plataforma, solo añadir un nuevo JSON.

### Referencias

React i18next
https://react.i18next.com/

```

```

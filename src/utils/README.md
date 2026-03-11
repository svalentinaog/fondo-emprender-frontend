# Utils

Utilidades pequeñas y puras (sin estado), enfocadas en reutilización.

Ejemplos típicos:

- formateadores (fechas, moneda, strings)
- transformaciones de datos (map/normalize)
- helpers de validación simple

Reglas:

- deben ser funciones puras cuando sea posible
- no deben depender de React
- no deben depender de una feature (si dependen, deben vivir en esa feature)


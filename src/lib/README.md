# Lib

Código compartido transversal (no UI) que no pertenece a un dominio específico.

Ejemplos típicos:

- clientes HTTP
- helpers de validación y parsing
- adapters de APIs
- configuración compartida

Regla práctica:

- si el código es específico de un dominio, debe ir en `src/features/<feature>/...`
- si el código es genérico pero de producto (no de UI), va aquí


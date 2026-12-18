# ¿Entra? — Contador de caracteres

Contador en español para revisar el largo de publicaciones antes de compartirlas. Está hecho con HTML, CSS y JavaScript puro, sin dependencias de ejecución ni proceso de compilación.

## Uso

Abrí `index.html` en un navegador. El contador muestra caracteres, palabras, tiempo estimado de lectura y el espacio restante según la plataforma elegida.

Plataformas incluidas: Instagram, X, TikTok, LinkedIn, YouTube y meta description.

## Flujo de desarrollo

- `main`: versión estable del proyecto.
- `develop`: rama de integración.
- Preparar cambios en ramas `feature/*` o `fix/*` y proponerlos mediante Pull Request.
- `main` y `develop` requieren el check `Verificar aplicación` del workflow `CI`.
- Se exige Pull Request y CI aprobado, sin requerir aprobaciones de terceros mientras haya un único desarrollador.
- El workflow valida sintaxis y ejecuta pruebas nativas de Node.js 24, sin instalar dependencias de ejecución.

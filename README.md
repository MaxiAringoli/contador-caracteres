# ¿Entra? — Contador de caracteres

Contador en español para revisar el largo de publicaciones antes de compartirlas. Está hecho con HTML, CSS y JavaScript puro, sin dependencias de ejecución ni proceso de compilación.

## Sitio web

[https://maxiaringoli.github.io/contador-caracteres/](https://maxiaringoli.github.io/contador-caracteres/)

La publicación se realiza automáticamente con GitHub Pages cuando hay cambios en `main`.

## Versionado

La versión vigente se muestra en el pie de la aplicación y los cambios se registran en [CHANGELOG.md](CHANGELOG.md). La versión inicial es `v1.0.0`.

## Uso

Abrí `index.html` en un navegador. El contador muestra caracteres, palabras, tiempo estimado de lectura y el espacio restante según la plataforma elegida.

Plataformas incluidas: Instagram, X, TikTok, LinkedIn, YouTube y meta description.

## Flujo de desarrollo

- `main`: versión estable del proyecto y origen de publicación.
- `develop`: rama de integración.
- Preparar cambios en ramas `feature/*` o `fix/*` y proponerlos mediante Pull Request.
- El workflow `CI` valida sintaxis y ejecuta pruebas nativas de Node.js 24 en los Pull Requests hacia `main`.
- El workflow `Publicar en GitHub Pages` publica los archivos estáticos al actualizarse `main`.

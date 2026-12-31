# Scripta

Sitio web con React, TypeScript, SCSS y Vite, publicado en GitHub Pages.

## Empezar

Requiere Node 22.12 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:4540

## Comandos

| Comando           | Qué hace                                                                 |
| ----------------- | ------------------------------------------------------------------------ |
| `npm run dev`     | Servidor de desarrollo en el puerto 4540                                 |
| `npm run check`   | Todas las verificaciones: tipos, lint, estilos, formato, pruebas y build |
| `npm run build`   | Genera el sitio en `dist/`                                               |
| `npm run preview` | Sirve `dist/` en el puerto 4541                                          |
| `npm run format`  | Da formato a todo el código                                              |

## Publicar en GitHub Pages

1. Sube el proyecto a la rama `main` de un repositorio de GitHub.
2. En el repositorio, abre Settings, Pages, y en Source elige **GitHub Actions**.
3. Cada cambio en `main` se verifica y se publica solo. Si algo falla, no se publica.

La ruta base se ajusta sola al nombre del repositorio.

Las reglas del proyecto están en [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

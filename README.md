# Chava · Juegos de mesa

Página de enlaces de Chava: juegos de mesa para reuniones y pedas.
Un solo lugar con las redes y los juegos agrupados por tipo: de decisión, de cartas, de preguntas, de mesa, de casino y copias de otros juegos.

## Tecnologías

- HTML, CSS y JavaScript puro con módulos ES nativos.
- Sin dependencias ni paso de compilación.

## Estructura

```
index.html                 Entrada de la página
assets/                    Logo y favicon
  thumbs/                  Íconos de sección
  games/                   Un SVG por juego
src/
  main.js                  Arranque y manejo de errores
  data/links.js            Perfil, redes y secciones (lo único que se edita)
  features/
    profile/               Avatar, nombre y descripción
    social/                Iconos de redes
    sections/              Títulos de sección y botones
  styles/
    tokens.css             Colores, tipografía y espacios
    base.css               Reinicio y página
    components.css         Perfil, redes, secciones y botones
```

## Licencia

MIT. Ver [LICENSE](LICENSE).

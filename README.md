# ismontmar-web

Sitio de **Ismontmar Capacitaciones SpA**. Trabajan Alexis y su socio (SpecStudio).

**Estado:** vista previa. Todavía no hay dominio ni hosting del cliente, así que lo que
hay acá es la parte pública del sitio para mostrarle el diseño a Carol. Lleva
`noindex` y un `robots.txt` que bloquea a Google. **Las dos cosas se quitan al publicar
en ismontmar.cl.**

## Verlo en tu computador

Abre `index.html` con doble clic. No necesita nada instalado.

## Qué hay

| Archivo | Qué es |
|---|---|
| `index.html` | Portada: cursos, cómo funciona, verificar certificado, empresas |
| `curso.html` | Plantilla de la ficha de un curso (se repite por cada curso) |
| `css/estilos.css` | Todos los estilos. **Los colores de marca están solo en `:root`** |
| `img/` | Aquí va el logo (`logo.png`) y las fotos cuando lleguen |

## Cuando llegue el logo

1. Guardarlo como `img/logo.png`.
2. En `index.html` y `curso.html`, cambiar el bloque marcado `LOGO:` por la imagen.
3. Ajustar los colores de `:root` en `css/estilos.css` a los del logo.

## Pendiente (no es de esta etapa)

Pago, ingreso de alumnos, material, pruebas, certificados y acceso empresas. Los botones
correspondientes están desactivados a propósito.

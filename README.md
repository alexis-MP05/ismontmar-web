# ismontmar-web

Plataforma de **Ismontmar Capacitaciones SpA** (OTEC, Villa Mininco). Trabajan Alexis y su socio (SpecStudio).

**Estado:** maqueta funcional. Se puede recorrer el flujo completo (comprar, estudiar,
rendir, obtener el certificado, verificarlo) y los paneles de empresa y de Ismontmar.
**No hay servidor:** los datos viven en el navegador de quien la abre (localStorage).
El botón «Reiniciar datos» de la franja amarilla vuelve todo al estado inicial.

Lleva `noindex` en cada página y un `robots.txt` que bloquea a Google. **Las dos cosas
se quitan al publicar en ismontmar.cl.**

## Verla

- En línea: https://alexis-mp05.github.io/ismontmar-web/ (con GitHub Pages activado)
- En tu computador: abre `index.html` con doble clic.

## Accesos de prueba (cualquier clave sirve)

| Quién | Usuario |
|---|---|
| Alumno con curso aprobado | RUT `12.345.678-5` |
| Alumno con curso a medias | RUT `15.432.987-1` |
| Empresa | `losrobles` o `malleco` |
| Ismontmar (administración) | `ismontmar` (enlace «Acceso Ismontmar» en el pie) |

Folios para verificar: `IM-2026-0147` (digital), `IM-2025-0031` (papel).

## Páginas

| Archivo | Qué es |
|---|---|
| `index.html` | Portada: cursos, cómo funciona, quiénes somos, verificar, empresas + cotización |
| `curso.html?id=…` | Ficha de cada curso (se arma sola con `js/datos.js`) |
| `carrito.html` | Carrito → datos (persona o empresa con lista de trabajadores) → pasarela simulada → acceso |
| `ingresar.html` | Ingreso de alumno, empresa e Ismontmar |
| `alumno.html` | Mis cursos: avance, plazo, aviso de vencimiento |
| `aula.html?i=…` | Lecciones, material y evaluación (banco de preguntas al azar, tiempo, intentos, nota 1–7 con 60%) |
| `certificado.html?folio=…` | Certificado imprimible / PDF con folio |
| `verificar.html` | Verificación pública de folios (digitales y en papel) |
| `empresa.html` | Panel empresa: trabajadores, avance, vencimientos, certificados |
| `panel.html` | Panel Ismontmar: resumen, alumnos y notas, ventas, certificados, certificados en papel, vencimientos y avisos, cotizaciones, cursos |

## Dónde cambiar cosas

- **Cursos, precios, preguntas:** `js/datos.js` (`CURSOS`). Reglas de la prueba: `EVALUACION`.
- **Colores:** solo en `:root` de `css/estilos.css`. El rojo sale del logo.
- **Contacto:** `CONTACTO` al inicio de `js/app.js`.
- **Cabecera y pie:** se dibujan desde `js/app.js` (un solo lugar para todas las páginas).

## Fotos

Logo y fotos sacados del Instagram @ismontmar (recortados para quitar el texto de los
flyers). Cuando lleguen las fotos y el logo en buena calidad, se reemplazan en `img/`
con el mismo nombre.

## Lo que en la maqueta es simulado

Pago (pasarela), correos (bienvenida, vencimientos, certificado), descarga de PDFs del
material, ZIP de certificados de empresa, lectura de la planilla de certificados en papel
y la validación de claves. En la versión real todo eso va en el servidor.

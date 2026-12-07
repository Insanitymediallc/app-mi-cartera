# Avance · Vitrina navegable (encargo 2026-12-07)

Repo: `E:\APPS\Mi Cartera App\web` (rama `main`). Entrega: `docs/index.html` v0.3.1 en un solo fichero
(CSS y JS inline, sin CDN). NO push: el orquestador gatea y sube.

## Estado

- [x] Paso 1: demo navegable (marco, cinta, barra con 4 pestañas, Hoy/Reportes = título exacto del
      placeholder actual, Deudores 05 con buscador y filtros en vivo, estado en memoria con los 3
      deudores coherentes).
- [x] Paso 2: Ficha 07 (con nota «Registrar pago» llega en la etapa 3), formulario 06 interactivo
      (capital/ganancia/total enlazados, tarjeta verde, validaciones exactas, guardar/editar/eliminar
      con diálogo) y Ajustes 12 interactivo (tarjetas → pantallas internas con volver).
- [x] Paso 3: documentación secundaria tras el chip «Avances» (etapa 2 completada, etapa 3 en curso),
      pie v0.3.1 y verificación Playwright 390×844 con capturas.

Todo cerrado CERRADO 2026-12-07 en un solo commit verde (el trabajo salió entero en una pasada):
`0de6d7b` · suite `probar-vitrina.mjs` en verde (18 capturas, 0 errores de consola). Sin push:
le toca al orquestador tras el gate.

## Datos de ejemplo fijados (hoy de la demo = lun 7 dic 2026)

- Luis Torres · quincenal · 6 cuotas de $ 45,00 (total $ 270,00) · cuotas 1–2 pagadas (Efectivo en
  dólares) · cuota 3 atrasada (vence vie 27 nov, 10 días) · debe $ 180,00 · atrasado.
- María Pérez · semanal · 8 cuotas de $ 40,00 (total $ 320,00) · cuota 1 HOY (lun 7 dic) · debe $ 320,00.
- Pedro Martínez · mensual · 6 cuotas de $ 75,00 (total $ 450,00) · cuota 1 próxima (mié 10 dic) ·
  debe $ 450,00 · al día.

## Decisiones (fuera de dudas de la guía, lo más simple y fiel)

- Los placeholders de Hoy/Reportes en la app real (PantallaPestana) SOLO muestran el título: la demo
  replica eso, sin inventar texto de «próximamente».
- `Eliminar deudor` vive en Editar deudor (así lo manda 06 de la guía); desde Ficha se llega con
  «Editar datos».
- Nota «Ganas …» con unidad $: se muestra el paréntesis con el % calculado (único formato documentado).
- Día de la demo fijo en 7 dic 2026 para que los estados (Hoy/Atrasado/Al día) no se muevan al abrir.
- Un préstamo por deudor en la demo (Nuevo préstamo es etapa 6).

## Verificación

- Guion propio en `E:\APPS\Mi Cartera App\herramientas\navegador\probar-vitrina.mjs` (Playwright,
  Chrome del sistema, viewport 390×844, consola vigilada, salidas a fichero).
- Capturas en `E:\APPS\Mi Cartera App\herramientas\navegador\` (carpeta ignorada por git; no commitear).
- Informe final: `E:\APPS\Mi Cartera App\herramientas-corte\informe-vitrina-navegable.md`.

## Cómo retomar

1. `git -C "E:\APPS\Mi Cartera App\web" log --oneline -n 5` y `git -C ... status` para ver el último
   commit de punto de control de esta vitrina.
2. Seguir el primer cuadro sin marcar de «Estado» arriba.
3. Prueba rápida: `node "E:\APPS\Mi Cartera App\herramientas\navegador\probar-vitrina.mjs"` con el
   server local de `docs/` arrancado (`python -m http.server 8765 --directory docs` en background).
4. Commitar por rutas al cerrar cada paso; actualizar este fichero antes del commit.

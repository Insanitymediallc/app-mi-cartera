# Avance · Vitrina navegable

Repo: `E:\APPS\Mi Cartera App\web` (rama `main`). Entrega: `docs/index.html` **v0.7.0** en un solo fichero
(CSS y JS inline, sin CDN).

## Estado

- [x] v0.3.1 (Etapa 2): demo navegable, Deudores 05 con buscador/filtros, Ficha 07 base, formulario 06 interactivo y Ajustes 12.
- [x] **v0.4.1 (Etapa 3 · Cobros, 2026-12-07)**:
  - Arranque directo en la pestaña **Hoy (04)** igual que la app real: cabecera con fecha larga y campana, tarjeta verde `Te deben en total` (tocar abre Deudores), tarjeta blanca `Cobrado en diciembre`, secciones `Toca cobrar hoy` y `Atrasados` con totales y botón `Registrar pago`, más botón flotante `+ Nuevo deudor`.
  - Pantalla **Registrar pago (09)** completa: monto en dólares (validación `.` sin romper ni volverse 0), botones rápidos (`Esta cuota`, `2 cuotas`, `Todo`), 6 formas de pago, selector de tasa para bolívares (`Otra tasa` con cálculo en vivo `Paga en bolívares`), referencia con mínimo 4 caracteres alfanuméricos, fecha del pago y `Guardar y crear voucher`.
  - Pantalla **Voucher (11)** fiel a B10: `Pago registrado` / `Voucher`, `N.º 0001` en adelante sin reciclar números, `ANULADO` cuando aplica, monto, resumen exacto de cuotas, método, referencia `****XXXX`, bolívares/tasa, pagado hasta hoy, saldo restante, próxima cuota, botones de compartir con aviso de demo y `Listo`.
  - **Ficha (07)** actualizada: botón real `Registrar pago` en la próxima cuota, mensaje `Terminó de pagar el ...` al saldar, segunda línea de cuotas pagadas/con abono y diálogo de pagos por cuota con `Ver voucher` y `Anular pago`.
  - Vista **Avances** y pie actualizados (`d7dfb39`).
- [x] **v0.5.0 (Etapa 4 · No pagó y Mover fecha, 2026-12-07)**:
  - Botones `No pagó` / `Mover fecha` en **Hoy (04)** (en fila igualada con `Registrar pago`) y en **Ficha (07)** debajo de `Registrar pago` cuando la cuota es de hoy o atrasada.
  - Hoja inferior **No pagó (10)** interactiva: título exacto según el caso, 5 chips de recargo (`No aumentar`, `$ 2,00`, `$ 5,00`, `$ 10,00`, `Otro monto` validado entre `$ 0,01` y `$ 1.000,00`), tarjeta `Así queda el calendario` con fechas tachadas y montos actualizados en vivo, interruptor `Escribirle por WhatsApp al guardar` (el envío por WhatsApp se activa en etapa 5), y guardado que corre fechas en orden sin juntar cuotas.
  - Vista **Avances** y pie actualizados a `v0.5.0` (etapa 4 completada, etapa 5 siguiente, sin APK por orden del dueño).
- [x] **v0.5.1 (ajuste visual en Hoy, 2026-12-07)**:
  - Reubicado `+ Nuevo deudor` en el encabezado de **Hoy (04)** (en línea propia junto a `Hoy`, debajo de la fecha y la campana), quitando el flotante superpuesto para que no quede atravesado sobre las tarjetas al hacer scroll en desktop ni en celular.
- [x] **v0.6.0 (Etapa 5 · Tasas en vivo, bolívares y WhatsApp, 2026-12-07)**:
  - Tarjeta de tasas (`Dólar BCV`, `Euro BCV`, `USDT`) en **Hoy (04)**, conversión a bolívares en Hoy, Deudores, Nuevo/Editar deudor, Ficha, Registrar pago, Hoja No pagó y Voucher.
  - Pantallas completas **Tasas del dólar y euro (19)**, **Tasa manual (22)** y **Mensajes de WhatsApp (20)** accesibles desde Hoy y Ajustes (con subtítulos reales en 12).
  - Hojas inferiores **Tasa de esta deuda (21)** en 06/07 y **Escribirle por WhatsApp (08)** desde el globo de Hoy (04), botón `WhatsApp` en Ficha (07) e interruptor activo en Hoja No pagó (10).
- [x] **v0.7.0 (Etapa 6 · Alertas y sonido, 2026-12-07)**:
  - Pantalla **Alertas y sonido (15)** desde la campana de Hoy y desde Ajustes (12), con interruptores de días de cobro y atrasados, selector de hora, tarjeta verde de sonido (`Ahora: …`), vista previa fija `ASÍ TE LLEGAN` y botón `Probar la alerta ahora` con datos reales de la demo.
  - Subtítulo en vivo en **Ajustes (12)** reflejando la hora y sonido elegido (o `Apagadas`).

## Datos de ejemplo fijados (hoy de la demo = lun 7 dic 2026)

- Luis Torres · quincenal · 6 cuotas de $ 45,00 (total $ 270,00) · cuotas 1–2 pagadas (vouchers `N.º 0001` y `N.º 0002` de oct/nov 2026, `Efectivo en dólares`) · cuota 3 atrasada (vence vie 27 nov, 10 días) · debe $ 180,00 · atrasado.
- María Pérez · semanal · 8 cuotas de $ 40,00 (total $ 320,00) · cuota 1 HOY (lun 7 dic) · debe $ 320,00.
- Pedro Martínez · mensual · 6 cuotas de $ 75,00 (total $ 450,00) · cuota 1 próxima (mié 10 dic) · debe $ 450,00 · al día.
- `Cobrado en diciembre` arranca en `$ 0,00` (`0 pagos`) porque los pagos históricos de Luis son de octubre y noviembre; cada nuevo pago registrado en diciembre actualiza el contador al instante.

# Avance · Vitrina navegable

Repo: `E:\APPS\Mi Cartera App\web` (rama `main`). Entrega: `docs/index.html` **v0.4.0** en un solo fichero
(CSS y JS inline, sin CDN).

## Estado

- [x] v0.3.1 (Etapa 2): demo navegable, Deudores 05 con buscador/filtros, Ficha 07 base, formulario 06 interactivo y Ajustes 12.
- [x] **v0.4.0 (Etapa 3 · Cobros, 2026-12-07)**:
  - Arranque directo en la pestaña **Hoy (04)** igual que la app real: cabecera con fecha larga y campana, tarjeta verde `Te deben en total` (tocar abre Deudores), tarjeta blanca `Cobrado en diciembre`, secciones `Toca cobrar hoy` y `Atrasados` con totales y botón `Registrar pago`, más botón flotante `+ Nuevo deudor`.
  - Pantalla **Registrar pago (09)** completa: monto en dólares (validación `.` sin romper ni volverse 0), botones rápidos (`Esta cuota`, `2 cuotas`, `Todo`), 6 formas de pago, selector de tasa para bolívares (`Otra tasa` con cálculo en vivo `Paga en bolívares`), referencia con mínimo 4 caracteres alfanuméricos, fecha del pago y `Guardar y crear voucher`.
  - Pantalla **Voucher (11)** fiel a B10: `Pago registrado` / `Voucher`, `N.º 0001` en adelante sin reciclar números, `ANULADO` cuando aplica, monto, resumen exacto de cuotas, método, referencia `****XXXX`, bolívares/tasa, pagado hasta hoy, saldo restante, próxima cuota, botones de compartir con aviso de demo y `Listo`.
  - **Ficha (07)** actualizada: botón real `Registrar pago` en la próxima cuota, mensaje `Terminó de pagar el ...` al saldar, segunda línea de cuotas pagadas/con abono y diálogo de pagos por cuota con `Ver voucher` y `Anular pago`.
  - Vista **Avances** y pie actualizados a `v0.4.0` (etapa 3 completada, etapa 4 siguiente).

## Datos de ejemplo fijados (hoy de la demo = lun 7 dic 2026)

- Luis Torres · quincenal · 6 cuotas de $ 45,00 (total $ 270,00) · cuotas 1–2 pagadas (vouchers `N.º 0001` y `N.º 0002` de oct/nov 2026, `Efectivo en dólares`) · cuota 3 atrasada (vence vie 27 nov, 10 días) · debe $ 180,00 · atrasado.
- María Pérez · semanal · 8 cuotas de $ 40,00 (total $ 320,00) · cuota 1 HOY (lun 7 dic) · debe $ 320,00.
- Pedro Martínez · mensual · 6 cuotas de $ 75,00 (total $ 450,00) · cuota 1 próxima (mié 10 dic) · debe $ 450,00 · al día.
- `Cobrado en diciembre` arranca en `$ 0,00` (`0 pagos`) porque los pagos históricos de Luis son de octubre y noviembre; cada nuevo pago registrado en diciembre actualiza el contador al instante.

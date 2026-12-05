# GVO 1.2.1 · Lectura de los carteles del jardín

El 5 de diciembre de 2026 José David solicitó que GVO leyera los carteles
morados ya impresos y que respetara los rótulos de las salas II y III.
El cambio se limita al lector de cámara de las cuatro salidas.

## Compatibilidad y recorrido

El lector prueba los módulos oscuros y los claros. En fotogramas alternos usa
una imagen reducida con un umbral global de contraste. Esta segunda lectura
permitió reconocer el cartel de Sala IV en la fotografía de campo. La vista
de cámara conserva sus colores y cada intento hace una sola decodificación.

Los carteles impresos II y III llevan intercambiados los tokens. La
equivalencia se aplica a los módulos claros antes de validar la estación.
Los originales en negro sobre blanco siguen su correspondencia habitual.
[Tabla de las dos tiradas](../02_FLUJO_QR_Y_ESTACIONES.md#carteles-morados-del-jardín--gvo-121).

## Verificación previa a la activación

- Los dos QR de entrada de la fotografía se decodificaron y cotejaron con
  los originales de campo. Coincidieron la red, su configuración de acceso
  y la URL HTTPS con ruta `/qr/start`. La clave permanece en campo.
- En Chromium, una sesión nueva recorrió la aplicación desde el inicio hasta
  el Mirador usando el lector de producción. Una cámara simulada presentó
  recortes de la foto en sus colores originales. Cada sala rechazó un cartel
  de otra sala y después aceptó el correcto. Se verificó el progreso guardado.
- Veinte navegadores simultáneos en el PC de campo llegaron a Portada en
  staging por loopback. El percentil 95 fue 18,33 s. Se registraron 2.236
  respuestas y cero errores de los clientes. La prueba física de las cuatro
  salas con cámara de iPhone y Android queda pendiente.

Para una visita ya abierta con la edición anterior, recargar GVO en la misma
pestaña al salir del lector permite obtener la actualización conservando el
progreso guardado en ese navegador.

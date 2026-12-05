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

## Instalación y comprobación en MOMOTTO_PC

El 5 de diciembre se compiló desde el commit
`23db375434dbeb1f3dba81f632cd56cf4dd4d186`. Pasaron las 741 pruebas
de la aplicación. Se validó el recorrido sobre la compilación final en staging
y se repitió la ráfaga antes de activarla. Los 20 clientes llegaron a Portada,
con 18,33 s en el percentil 95 y 2.931 respuestas.

Campo activó el directorio de la nueva versión mediante recarga de Caddy.
El índice de `/qr/start` respondió HTTP 200 con certificado válido y SHA-256
`1112314c1bedcd3fecb1e3a574646fbd7353b6cb9ddc62ac80ae3e442107061c`.
Se conservan el directorio R2 y la copia de la configuración anterior.

| Prueba en la instalación activa | Resultado |
| --- | --- |
| Cartel de conexión | El QR de la foto coincide en red, seguridad y clave con el original de OKUA-GVO verificado en campo. |
| Cartel de inicio | Coincidencia exacta del enlace. La sesión nueva abrió la guía en el navegador habitual de prueba por HTTPS. |
| Cuatro carteles morados | En cámara simulada, las cuatro salidas rechazaron un cartel fuera de orden y aceptaron el correspondiente a su rótulo. La sesión llegó al Mirador y guardó las Polaroids Jardín y Navidad. |
| Ráfaga de entrada por HTTPS | 20 de 20 llegaron a Portada. Percentil 95 de 25,66 s, 2.180 respuestas, 140.072.073 bytes y cero errores de cliente. |
| Salas y 16 audios locales por HTTPS | 20 clientes, 7.040 solicitudes, 720.495.220 bytes y cero errores de estado, longitud o huella. Incluye solicitudes parciales de audio. |

Las pruebas de 1.2.1 usaron Chromium y clientes HTTP desde MOMOTTO_PC hacia
la IP de la interfaz local del servidor. En la comprobación anterior con R2,
un iPhone físico abrió el mismo inicio por el MikroTik con la VPN desactivada,
tanto con datos móviles apagados como encendidos. La lectura de estas dos hojas
con las cámaras físicas de iPhone y Android y el rendimiento con veinte equipos
por radio siguen pendientes de validación en campo.

# 1DAM_PI_DentalTurno
Repositorio habilitado para el desarrollo del proyecto intermodular del CFGS 1DAM.

## PI_004 · Prototipo de servidor

Con Node.js 22 o superior, ejecutar `npm ci` y luego `npm start` desde la carpeta del proyecto.
Abrir [TurnoDental](http://localhost:3000/) en el navegador. Los datos son ficticios.

| Consulta GET | Resultado con los datos iniciales |
| --- | --- |
| [/api/ofertas](http://localhost:3000/api/ofertas) | Las tres ofertas |
| [/api/ofertas/urgentes](http://localhost:3000/api/ofertas/urgentes) | Ofertas 1 y 3 |
| [/api/ofertas/ciudad/Valencia](http://localhost:3000/api/ofertas/ciudad/Valencia) | Ofertas 1 y 2 |
| [/api/ofertas/2](http://localhost:3000/api/ofertas/2) | Una oferta de auxiliar dental |
| [/api/ciudades](http://localhost:3000/api/ciudades) | Valencia y Alzira |
| [/api/resumen](http://localhost:3000/api/resumen) | 3 ofertas, 2 urgentes y 1 no urgente |

Una ciudad sin ofertas devuelve una lista vacía. Un identificador inexistente como
[999](http://localhost:3000/api/ofertas/999) devuelve HTTP 404.

Ejecutar `node --test index.test.js` para comprobar la página y la API en un puerto temporal.

Practica 2 - aplicacion de paises con Next.js

Aplicación web desarrollada con Next.js que consume la API pública REST Countries para mostrar información sobre los países del mundo. 

Instalacion 
npm install

Ejecución
npm run dev

La aplicación se abre en http://localhost:3000

La aplicación tiene dos páginas:

PAGINA PRINCIPAL
Salen todos los paises en tarjetas. Cada tarjeta tiene la bandera, el nombre y la población. 
Hay un buscador por nombre y un filtro por región. 
La página consigue los datos de la API en el servidor, usando un Server Component de Next.js.

MAS EXPLICADA LA PAGINA
Al hacer clic en un país se navega a su página donde se muestran los detalles. La URL usa el código de tres letras del país, para españa seria /country/ESP. En esta página se muestra el nombre oficial, la capital, la subregión, los idiomas y las monedas. También hay un botón para volver a la página principal.


Cómo se han tratado los datos anidados de la API:
La API no devuelve los datos como strings simples, sino como objetos o arrays. 
En todos los casos se usa `?.` y `?? '—'` para evitar errores cuando algún país no tiene un campo concreto.

PROBLEMAS ENCONTRADOS

Entender la estructura de la API: al principio no tenia claro que campos como idiomas o monedas eran objetos anidados y no strings. 

Rutas dinámicas con caracteres especiales**: al principio la ruta usaba el nombre del país en la URL, lo que causaba errores con países como "Côte d'Ivoire". Se ha solucionado usando el código de 3 letras del país como parametro de la ruta.

Parámetros de ruta en Next.js 15+: en esta versión `params` hay que usar `await params` para acceder al código del país. Sin esto la página siempre devolvía error porque el código era `undefined`.

Datos que faltan en algunos países: no todos los países tienen capital, idiomas o monedas en la API. He añadido comprobaciones para mostrar un guión en esos casos y evitar que la app petase.

CONCLUSION

La práctica ha servido para entender cómo funciona Next.js con el App Router, la diferencia entre Server Components y Client Components, y cómo se gestionan las rutas dinámicas. Lo más difícil para mi ha sido entender la estructura de los datos de la API y adaptarse a los cambios de Next.js respecto a versiones anteriores.

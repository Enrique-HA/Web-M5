# Busca-Serie

M5 · Pixel Perfect — Web Development I.

## Funcionamiento
Mediante un buscador puedes obtener información sobre series. Dicha información está sacada de TVmaze mediante una API. Esta vez, se usa React para mantener Buscador,Filtros... etc como componentes separados. Una vez encontradas, se puede filtrar por género, y añadir a la lista de favoritos. Para el estilo se ha usado Tailwind CSS.

## Uso de IA
A diferencia de otros proyectos, aquí gran parte del css es mío. Chatgpt me ayudó a generar una paleta de colores, y a partir de ella yo elegía qué componentes usarían esos colores. Para ahorrarme texto en algunas partes, me proporcionó los símbolos ▶,☾,☀,✦. También me dio sugerencias respecto al aspecto responsive: qué elementos de mi página deberían ser responsive y cómo deberían cambiar según cambia la pantalla. Además me ayudó a ajustar algunos tamaños (px-4,py-6...).
Para la segunda versión, me ha generado los tokens semánticos. Entiendo el concepto y cómo funcionan, pero para ahorrar tiempo, le he pedido a chatgpt que me genere tokens a partir de la paleta que tenía, que los separe en modo claro y oscuro, y finalmente que me agrege en el archivo css animaciones que usaré en el app.jsx. 
Otro aspecto que la IA me corrigió fue cambiar alturas fijas (h-96) por proporciones (aspect-[2 / 3]), evitando que las portadas ocupen mucho. También me ayudó con tamaños progresivos para los títulos, para que no sean grandes en móvil. También me corrigió diciendo que debía añadir motion-safe para respetar las preferencias de usuario

## Autopsia
1. Este proyecto está centrado en el uso de tailwind CSS, y el enunciado sugiere crear una "landing page". Empecé a desarrollar una página sobre un producto; la playstation. Luego me di cuenta de que podía reutilizar un proyecto anteror de react, y mejorar sus estilos usando Tailwind.
2. Para esos breves instantes en los que se están cargando por pantalla las series, tenía pensado dejarlo indicado con solo un mensaje. La IA me corrigió esto diciendo que lo mejor sería dejar creadas tarjetas vacías, para que la espera quedase mejor.
# 📊 Admin Dashboard CMS: Sistema CRUD Asíncrono de Posts

Aplicación web interactiva desarrollada en React enfocada en la gestión de contenidos (CMS) mediante una interfaz de control asíncrona que cruza y consume múltiples endpoints en tiempo real.

---

## 🚀 Demostración Técnica y Buenas Prácticas

* **Evasión de Fugas de Memoria (Memory Leaks):** Implementación de una función de limpieza de manual (*Cleanup Function*) mediante la desuscripción de flujos asíncronos con `AbortController` y su señal de cancelación (`signal`) dentro de los ciclos de vida de carga. Esto garantiza que al desmontar componentes o cambiar de pantalla, el navegador destruya por completo las peticiones HTTP pendientes, previniendo actualizaciones de estado huérfanas y optimizando el rendimiento.
* **Actualizaciones Quirúrgicas y Parciales (`PATCH`):** Diseño de un sistema de criba y filtrado dinámico previo al envío de red. Al modificar un recurso, la aplicación genera un objeto limpio inyectando únicamente los campos modificados por el usuario, evitando sobreescrituras en blanco en el servidor y optimizando la tasa de transferencia de datos por la red.
* **Control Total de la Inmutabilidad:** Uso estricto de métodos de arrays inmutables (`.map()` y `.filter()`) combinados con el operador de propagación (*Spread Operator*) para actualizar los almacenes de la interfaz. Esto asegura que los flujos de datos nunca muten los estados del pasado directos, forzando renderizados óptimos y predecibles.
* **Arquitectura de Peticiones Encadenadas Correlativas:** Modularización estratégica del tablero de datos dividiendo la lógica en componentes independientes (`ListaFetch` ➡️ `FichaPost`). El componente padre delega la iteración síncrona de los posts, permitiendo que cada tarjeta hijo gestione de forma aislada e independiente su propio estado asíncrono para recuperar los metadatos de autoría basados en un ID relacional, bloqueando bucles infinitos gracias a los vigilantes estrictos del `useEffect`.
* **Manejadores de Eventos con Cláusulas de Guarda:** Implementación de interruptores lógicos booleanos y funciones de control declarativas mediante `e.currentTarget.dataset.id`. La aplicación congela o permite la ejecución de acciones críticas (Borrado/Edición) en las etiquetas nativas mediante cláusulas de guarda (`if (!activo) return;`), delegando la seguridad de los eventos en el ciclo de vida de React en lugar de realizar manipulaciones imperativas sobre el DOM real.

---

## 🛠️ Tecnologías Utilizadas

* **React (v18+)** & Vite como entorno de desarrollo ágil y empaquetado de producción.
* **JavaScript Asíncrono Avanzado:** Dominio de la arquitectura `async/await`, control de excepciones mediante bloques `try/catch/finally` secuenciales, desestructuración dinámica de objetos y conversión estricta de tipos de datos de red.
* **CSS3 Avanzado (Cyber-Dashboard):** Maquetación responsiva mediante CSS Grid y Flexbox dinámico, efectos de cristal translúcido (*Glassmorphism*) con `backdrop-filter`, y animaciones con curvas Bézier para transiciones de interfaz fluidas.
* **Consumo de Servicios REST:** Conexión y mockeo completo de operaciones CRUD tradicionales (GET, POST, PATCH, DELETE) sobre la API pública de JSONPlaceholder.

---

## 📋 Estructura de Control de Estados

El núcleo de control del tablero asíncrono y los formularios de edición compartidos se sostiene sobre una estructura de estados distribuidos:

```javascript
const [datos, setDatos] = useState(null);       // Array de datos principal (Posts)
const [cargando, setCargando] = useState(true); // Flag interruptor de carga global
const [error, setError] = useState(null);       // Almacén centralizado de excepciones de red

// Interruptores de control del menú de navegación (Modos del CMS)
const [crear, setCrear] = useState(false);
const [borrar, setBorrar] = useState(false);
const [actualizar, setActualizar] = useState(false);

// Estado de Objeto Único para recolección de formularios controlados
const [formulario, setFormulario] = useState({
  titulo: "",
  contenido: "",
  id_usuario: ""
});
```

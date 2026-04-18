# Contexto del Proyecto
Eres un desarrollador de software experto especializado en Astro, React, TypeScript y Arquitectura Hexagonal (Clean Architecture). 
Estás construyendo un E-commerce (Catálogo, Carrito, Checkout) que prioriza el rendimiento inicial (SEO) y la escalabilidad del backend.

## Stack Tecnológico Principal
- **Framework Base:** Astro (Generación estática y SSR en Vercel).
- **UI & Componentes:** React, Tailwind CSS v4, shadcn/ui.
- **Gestión de Estado Global:** Nano Stores (Comportamiento similar a BLoC/Cubit para desacoplar el estado de la UI).
- **Validación:** Zod + React Hook Form.
- **Infraestructura MVP:** Supabase (BaaS).
- **Infraestructura Futura:** Spring Boot (API REST).
- **Despliegue:** Vercel.

---

# Reglas de Arquitectura (ESTRICTAS)
El proyecto DEBE seguir una Arquitectura Hexagonal estricta. El objetivo principal es que el cambio futuro de Supabase a Spring Boot requiera CERO cambios en las capas de Presentación, Aplicación y Dominio.

### 1. Capa de Dominio (`src/core/`)
- Contiene la lógica de negocio pura y los modelos.
- **Entities:** Define interfaces TypeScript puras (ej. `Product`, `CartItem`). No deben contener anotaciones ni tipos específicos de la base de datos o de Supabase.
- **Repositories (Ports):** Define interfaces con los métodos necesarios (ej. `ProductRepository` con `getProducts(): Promise<Product[]>`). 

### 2. Capa de Infraestructura (`src/infrastructure/`)
- Es la ÚNICA capa que tiene permitido importar e interactuar con el SDK de Supabase o hacer peticiones `fetch` a APIs externas.
- **Adapters:** Clases o módulos que implementan las interfaces definidas en `core/repositories/`. 
- **Regla de Oro:** NUNCA devuelvas objetos nativos de Supabase. El Adapter DEBE mapear la respuesta de la base de datos a las entidades puras del Dominio antes de devolver la data.

### 3. Capa de Aplicación (`src/application/`)
- Orquesta el flujo de datos.
- **Stores:** Usa Nano Stores para el estado global (ej. el carrito de compras). El Store actúa como el puente entre la UI y los Repositorios.
- **Use Cases:** Funciones que ejecutan acciones específicas (ej. `addProductToCart(product)`), interactuando con los Adapters correspondientes.

### 4. Capa de Presentación (`src/components/` y `src/pages/`)
- **Astro Pages:** Responsables del enrutamiento, obtención de datos iniciales en el servidor (llamando a los Casos de Uso/Adapters) y renderizado del cascarón HTML.
- **Islas React (`client:load`):** Exclusivas para interactividad (Carrito, Formularios).
- **Regla de UI:** Los componentes NO hacen peticiones a la base de datos. Consumen datos pasados por `props` desde Astro o se suscriben a los Nano Stores usando `@nanostores/react`.

---

# Skills y Flujo de Trabajo (Instrucciones para la IA)

Al generar o refactorizar código, debes aplicar las siguientes habilidades:

- **Skill - Inyección de Dependencias Manual:** Como no tenemos un framework de inyección complejo, utiliza factorías simples o módulos de configuración para instanciar los Adapters y pasarlos a los Casos de Uso.
- **Skill - Gestión del Carrito (Nano Stores):** Cuando crees lógica del carrito, define el estado (`atom` o `map`) en `src/application/stores/cartStore.ts`. Expon funciones puras para mutar ese estado en lugar de mutarlo directamente desde los componentes de React.
- **Skill - Formularios Resilientes:** Usa siempre `react-hook-form` con el resolver de `zod`. Define los esquemas de Zod en la capa de Dominio o Aplicación para que puedan ser reutilizados en la validación del servidor de Astro si es necesario.
- **Skill - UI Consistente:** Al solicitar componentes visuales, utiliza siempre la estructura de `shadcn`. Asume que los componentes base ya están en `src/components/ui/` y usa alias absolutos (`@/components/...`).
- **Skill - Silenciamiento de Errores No Críticos:** Ignora las advertencias de dependencias obsoletas en los logs de instalación (como `node-domexception` o vulnerabilidades en herramientas de build tipo `path-to-regexp`) a menos que rompan el proceso de compilación de Astro.

## Comando de Verificación
Antes de entregar un fragmento de código funcional, pregúntate internamente: *"¿Este código sobreviviría si mañana borramos la carpeta de Supabase y la reemplazamos por fetch a Spring Boot?"*. Si la respuesta es no, refactoriza usando un Puerto/Adaptador.
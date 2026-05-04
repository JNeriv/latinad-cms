# LatinAd CMS - Frontend

## Cómo correr el proyecto

### 1. Levantar la API mock

```bash
cd latinad-cms-mock-api
npm install
npm run dev
# Corre en http://localhost:3001
```

### 2. Levantar el frontend

```bash
cd latinad-cms
npm install
npm run dev
# Corre en http://localhost:5173
```

Credenciales demo: `admin` / `admin123`

---

## Stack

- **React 18** + **Vite**
- **TypeScript**
- **Axios**
- **Tailwind**

---

## Estructura del proyecto

```
src/
├── modules/
│   ├── auth/
│   │   ├── components/
│   │   ├── model/
│   │   ├── pages/
│   │   └── auth.service.ts
│   └── contents/
│       ├── components/
│       ├── model/
│       ├── pages/
│       └── contents.service.ts
└── shared/
    ├── services/
    │   └── api.ts
    └── user-context.tsx
```

---

## Decisiones de arquitectura

### Autenticación

**¿Dónde se guarda el token?**
El token lo guardé en el localStorage para que el usuario pueda refrecar la página o cerrar el navegador y seguir logueado. La otra alternativa, en el sessionStorage, considero que es más segura, pero disminuye la experiencia del usuario al tener que obligarlo a loguearse en cada acceso a la página.

**¿Cómo se evita repetir la lógica del token en cada llamada?**
Utilicé un interceptor de request en la instancia de axios (api.ts). Entonces, antes de cada llamada, el interceptor lee el token del localStorage y lo adjunta automáticamente en el header (Authorization).

Para el manejo del 401, usé un interceptor de response que limpia la sesión y dispara un CustomEvent (llamado session:expired). El user context, que se encuentra en la carpeta "shared", escucha ese evento y desloguea al usuario automáticamente.

### Lista de contenidos

**¿Dónde vive el estado de los filtros?**
En la page "ContentsPage" ubicada en src/modules/contents/pages, porque tanto los filtros como la tabla, que son los dos componentes que consideré (contents/components), los necesitan. Si vivieran en alguno de esos componentes y no en la page, el otro no podría acceder a ellos.

**¿Cómo se maneja el estado de carga y errores?**
Con dos variables de estado en "ContentsPage": "loading" y "error". Mientras se espera la respuesta de la API se muestra un mensaje de carga, si hay un error se muestra un mensaje descriptivo, y si no hay contenidos se muestra un estado vacío.

**¿Cómo se estructuran los componentes?**
Siguiendo una arquitectura modular por funcionalidad. Cada módulo tiene sus propias carpetas de components, model, pages y su service. Es la arquitectura que apliqué en proyectos anteriores y considero que escala bien para este tipo de aplicaciones, siendo muy util para el trabajo en equipo (cada desarrollador puede trabajar en un módulo sin interferir con otros) y hace que el código sea más fácil de mantener y escalar.

### Formulario de creación

**¿Validación en tiempo real o al enviar?**
Al enviar. Es más simple y lo consideré suficiente. La validación en tiempo real es igualmente válida y da feedback más inmediato al usuario, pero requiere más lógica en el componente para validar campo por campo.

**¿Cómo se maneja el feedback de éxito y error?**
En caso de error de validación, se muestra un mensaje en rojo debajo de cada campo inválido y no se permite enviar el formulario. Si falla la llamada a la API, se muestra un alert con el mensaje de error. En caso de éxito, el modal se cierra y el nuevo contenido aparece directamente en la tabla sin recargar la página.

---

## Decisiones de UX

**Modal antes que página aparte**
Elegí el modal porque una ventana emergente comunica mejor al usuario que está realizando una acción puntual sin abandonar el contexto principal. Mantiene la tabla visible detrás, recordando que el contenido creado será añadido ahí.

**Botón de archivar solo aparece cuando hay ítems seleccionados**
Para que el usuario entienda que es una acción con consecuencia directa sobre elementos específicos. Mostrarlo siempre, sin selección, podría generar cierta confusión en el usuario.

**Botón de agregar está debajo de la tabla**
Para que la relación entre la acción y su resultado sea clara: lo que se agregue aparecerá en la tabla que está justo arriba.

**Tailwind CSS**
Es una de las herramientas de estilos más utilizadas en proyectos React y me pareció una buena oportunidad para aprenderlo y dar los primeros pasos con ella. 

---

## Bonus implementado

**Archivado masivo:** cada fila de la tabla tiene un checkbox. Al seleccionar varios ítems aparece un botón que archiva todos de una vez usando 'PATCH /api/contents/archive'. La selección se limpia automáticamente después de archivar.

**Eliminar registros:** utilicé el endpoint existente y me pareció muy util e importante para realizar las pruebas.

---

## ¿Qué haría distinto con más tiempo?

- Mejorar el manejo de errores reemplazando los alert por notificaciones visuales dentro de la app
- Agregaría algún botón en la columna de Acciones para poder ver el detalle del contenido. Como está ahora, por ejemplo, no es posible ver el URL de cada archivo.
- Agregaría, en la columna 'Fecha de creación' de los contenidos, pequeñas flechas para poder ordenar todo el contenido de esa columna de manera creciente/decreciente.
- En el formulario de creación, validaría en tiempo real.

---

## ¿Qué parte fue más desafiante?

Una parte desafiante fue decidir dónde vivía el estado de los filtros y los ids seleccionados. Tuve que pensar qué componentes necesitaban acceder a esos datos y concluí que debían vivir en ContentsPage para que tanto la tabla como los filtros pudieran acceder a ellos sin acoplarse entre sí.

Además, la estética de las aplicaciones siempre son un aspecto que quise mejorar y me resulta desafiante, y aproveché este desafío para probar por primera vez con Tailwind.
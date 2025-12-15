# Planificador de Menú Semanal 🍴

Una aplicación interactiva que ayuda a planificar tu menú semanal de manera eficiente y a reducir el desperdicio de alimentos. Este proyecto está desarrollado con **HTML, CSS y JavaScript**, y permite a los usuarios gestionar ingredientes y descubrir recetas basadas en los ingredientes disponibles.

---

## Características principales ✨

### Gestión de Ingredientes

- Agrega, edita y elimina ingredientes disponibles en tu cocina.
- Arrastra y suelta ingredientes en un calendario semanal interactivo.

### Búsqueda de Recetas

- Encuentra recetas basadas en los ingredientes disponibles.
- Traducción automática de recetas al español para una mejor experiencia.

### Interactividad Total

- Edita o elimina ingredientes del calendario con clics o doble clics.
- Visualiza detalles completos de las recetas (ingredientes e instrucciones).

---

## Tecnologías utilizadas 🛠️

- **Frontend:** HTML, CSS, JavaScript
- **API de Recetas:** Spoonacular API
- **Traducción de Textos:** LibreTranslate API
- **Backend:** Node.js con Express

---

## Instalación y uso 🚀

### Clona el repositorio:

```bash
git clone https://github.com/Albertomfu/Planificador-menu-seguro.git
cd Planificador-menu-seguro/backend
```

### Instala las dependencias:

- npm install

### Configura las variables de entorno

Crea un archivo .env en la carpeta backend con tu API key de Spoonacular y los datos de correo si deseas usar la función de enviar lista:

RECIPE_API_KEY="TU_API_KEY_DE_SPOONACULAR"
EMAIL_USER="tuemail@gmail.com"
EMAIL_PASS="tucontraseña"

### Ejecuta el servidor:

node server.js

### Abre la aplicación en tu navegador:

Visita http://localhost:3000 para usar la app.

### Explora la aplicación

- Agrega ingredientes a tu lista.
- Arrástralos al calendario semanal.
- Busca recetas basadas en tus ingredientes.
- Visualiza detalles completos de las recetas.
- Genera tu lista de la compra, exporta como PDF o envíala por correo.

### Capturas de pantalla 🖼️

- Gestión de Ingredientes
- Calendario Semanal
- Detalle de Recetas

## Capturas de pantalla 🖼️

### 1. Página principal de la aplicación

![Gestión de Ingredientes](frontend/assets/images/home.png)

### 1. Gestión de Ingredientes

![Gestión de Ingredientes](frontend/assets/images/ingredientes.png)

### 2. Calendario Semanal

![recetas sugeridas](frontend/assets/images/recetas_sugeridas.png)

### 3. Detalle de Recetas

![Detalle de Recetas específicas](frontend/assets/images/receta_especifica.png)

### Contribuciones 🤝

¡Las contribuciones son bienvenidas!
Si deseas mejorar este proyecto:

- Haz un fork del repositorio.

- Crea una rama para tu funcionalidad:

git checkout -b nueva-funcionalidad

- Realiza tus cambios y haz commit.

- Envía un pull request explicando tus cambios.

### Autor 👨‍💻

Alberto Molina de la Fuente

### Licencia 📄

Este proyecto está licenciado bajo la Licencia MIT. Consulta el archivo LICENSE para más información.

¡Gracias por visitar este repositorio! Espero que esta aplicación te ayude a organizar tus menús y reducir el desperdicio de alimentos. 😊

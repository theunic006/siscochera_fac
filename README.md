# SisCochera - Facturación Frontend

Sistema de facturación electrónica SUNAT integrado con SisCochera, desarrollado con React y Tailwind CSS.

## 🚀 Tecnologías

- **React 18** - Biblioteca de UI
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework CSS utility-first
- **React Router** - Enrutamiento
- **Axios** - Cliente HTTP
- **Context API** - Gestión de estado

## 📋 Características

- ✅ Gestión de Clientes
- ✅ Emisión de Comprobantes Electrónicos (Facturas, Boletas)
- ✅ Integración con SUNAT
- ✅ Series de comprobantes
- ✅ Gestión de Empresas
- ✅ Consulta de RUC/DNI
- ✅ Validación de documentos
- ✅ Interfaz responsive

## 📦 Instalación

### Requisitos previos
- Node.js >= 18.0
- npm o yarn

### Pasos de instalación

```bash
# Clonar el repositorio
git clone https://github.com/theunic006/siscochera_fac.git
cd siscochera_fac

# Instalar dependencias
npm install

# Copiar archivo de configuración
cp .env.example .env

# Configurar variables de entorno
# VITE_API_URL=http://localhost:8000/api

# Modo desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

La aplicación estará disponible en `http://localhost:5173`

## 🐳 Docker

El proyecto incluye configuración Docker con Nginx:

```bash
# Build y ejecutar con Docker Compose
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener contenedores
docker-compose down
```

## 🏗️ Estructura del Proyecto

```
facturacion/
├── src/
│   ├── components/         # Componentes reutilizables
│   │   ├── clientes/      # Componentes de clientes
│   │   ├── comprobantes/  # Componentes de comprobantes
│   │   └── shared/        # Componentes compartidos
│   ├── contexts/          # Context API (Auth, etc)
│   ├── pages/             # Páginas principales
│   │   ├── Clientes.jsx
│   │   ├── Comprobantes.jsx
│   │   ├── Series.jsx
│   │   └── Empresas.jsx
│   ├── services/          # Servicios API
│   │   ├── clienteService.js
│   │   ├── comprobanteService.js
│   │   └── empresaService.js
│   ├── assets/            # Recursos estáticos
│   ├── App.jsx            # Componente principal
│   └── main.jsx           # Entry point
├── public/                # Archivos públicos
├── nginx.conf             # Configuración Nginx
├── Dockerfile             # Docker configuration
├── tailwind.config.js     # Configuración Tailwind
└── vite.config.js         # Configuración Vite
```

## 🎨 Características de UI

- **Tailwind CSS** para estilos modernos y responsive
- **Componentes reutilizables** para clientes, comprobantes y series
- **Navegación** con React Router
- **Modales** para crear y editar registros
- **Validación de formularios** en tiempo real
- **Consultas API** a SUNAT para validación de RUC/DNI

## 🔌 Integración con Backend

El frontend se conecta con el backend de Laravel para:
- Gestión de clientes
- Emisión de comprobantes
- Consulta de series
- Gestión de empresas emisoras
- Integración con SUNAT

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Servidor de desarrollo

# Producción
npm run build            # Build de producción
npm run preview          # Preview del build

# Linting
npm run lint             # Ejecutar ESLint
```

## 🔐 Variables de Entorno

Crear archivo `.env` con las siguientes variables:

```env
# URL de la API del backend
VITE_API_URL=http://localhost:8000/api

# Otras configuraciones
VITE_APP_NAME=SisCochera Facturación
```

## 📄 Tipos de Comprobantes

- **01** - Factura
- **03** - Boleta de Venta
- **07** - Nota de Crédito
- **08** - Nota de Débito

## 🔗 Endpoints Utilizados

```
GET    /api/facturacion/clientes          - Listar clientes
POST   /api/facturacion/clientes          - Crear cliente
PUT    /api/facturacion/clientes/{id}     - Actualizar cliente
DELETE /api/facturacion/clientes/{id}     - Eliminar cliente

GET    /api/facturacion/comprobantes      - Listar comprobantes
POST   /api/facturacion/comprobantes      - Emitir comprobante
GET    /api/facturacion/comprobantes/{id} - Ver comprobante

GET    /api/facturacion/series            - Listar series
POST   /api/facturacion/series            - Crear serie

GET    /api/facturacion/empresas          - Listar empresas
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 👥 Autor

**theunic006**

## 📄 Licencia

Este proyecto es privado.

## 🔗 Enlaces Relacionados

- Backend: [siscochera_b](https://github.com/theunic006/siscochera_b)
- Frontend Principal: [siscochera_f](https://github.com/theunic006/siscochera_f)
- Documentación SUNAT: [Portal SUNAT](https://www.sunat.gob.pe)


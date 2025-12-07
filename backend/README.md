# 🚀 Sistema de Cotización - Backend API

Sistema backend completo para gestión de cotizaciones rápidas para agencias de publicidad.

## 📋 Requisitos

- Node.js 18+ 
- MySQL 8.0+
- npm o pnpm

## 🔧 Instalación Local

### 1. Clonar e instalar dependencias

\`\`\`bash
cd backend
npm install
\`\`\`

### 2. Configurar variables de entorno

Copia el archivo \`.env.example\` a \`.env\` y configura:

\`\`\`bash
cp .env.example .env
\`\`\`

Edita \`.env\` con tus credenciales de MySQL.

### 3. Crear base de datos

\`\`\`bash
mysql -u root -p
CREATE DATABASE cotizador_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'cotizador_user'@'localhost' IDENTIFIED BY 'cotizador_pass';
GRANT ALL PRIVILEGES ON cotizador_db.* TO 'cotizador_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
\`\`\`

### 4. Ejecutar migraciones y seeds

\`\`\`bash
npm run migrate
npm run seed
\`\`\`

### 5. Iniciar servidor

\`\`\`bash
# Desarrollo (con nodemon)
npm run dev

# Producción
npm start
\`\`\`

El servidor estará en: **http://localhost:3001**

## 🐳 Instalación con Docker

### Opción más fácil y recomendada

\`\`\`bash
# Construir e iniciar todo
docker-compose up -d

# Ver logs
docker-compose logs -f backend

# Detener
docker-compose down

# Reiniciar desde cero (elimina datos)
docker-compose down -v
docker-compose up -d
\`\`\`

¡Listo! El backend estará en http://localhost:3001

## 📚 Endpoints API

### Autenticación

\`\`\`
POST   /api/auth/register    - Registrar usuario
POST   /api/auth/login       - Login (obtener token)
GET    /api/auth/me          - Obtener usuario actual
\`\`\`

### Proveedores

\`\`\`
GET    /api/proveedores          - Listar todos
GET    /api/proveedores/:id      - Ver uno
POST   /api/proveedores          - Crear
PUT    /api/proveedores/:id      - Actualizar
DELETE /api/proveedores/:id      - Eliminar
\`\`\`

### Productos

\`\`\`
GET    /api/productos                    - Listar todos
GET    /api/productos/:id                - Ver uno
GET    /api/productos/proveedor/:id      - Por proveedor
POST   /api/productos                    - Crear
PUT    /api/productos/:id                - Actualizar
DELETE /api/productos/:id                - Eliminar
\`\`\`

### Clientes

\`\`\`
GET    /api/clientes         - Listar todos
GET    /api/clientes/:id     - Ver uno
POST   /api/clientes         - Crear
PUT    /api/clientes/:id     - Actualizar
DELETE /api/clientes/:id     - Eliminar
\`\`\`

### Cotizaciones

\`\`\`
GET    /api/cotizaciones                  - Listar todas
GET    /api/cotizaciones/:id              - Ver una
GET    /api/cotizaciones/estadisticas     - Estadísticas
POST   /api/cotizaciones                  - Crear
PUT    /api/cotizaciones/:id              - Actualizar
PATCH  /api/cotizaciones/:id/estado       - Cambiar estado
DELETE /api/cotizaciones/:id              - Eliminar
\`\`\`

### Plantillas

\`\`\`
GET    /api/plantillas       - Listar todas
GET    /api/plantillas/:id   - Ver una
POST   /api/plantillas       - Crear
PUT    /api/plantillas/:id   - Actualizar
DELETE /api/plantillas/:id   - Eliminar
\`\`\`

## 🔐 Autenticación

Todas las rutas (excepto login/register) requieren token JWT en header:

\`\`\`
Authorization: Bearer <tu_token_aqui>
\`\`\`

### Ejemplo con curl:

\`\`\`bash
# Login
curl -X POST http://localhost:3001/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"admin@cotizador.com","password":"admin123"}'

# Usar token
curl http://localhost:3001/api/cotizaciones \\
  -H "Authorization: Bearer eyJhbGc..."
\`\`\`

## 👥 Usuarios de prueba

Después de ejecutar seeds:

\`\`\`
Admin:
  Email: admin@cotizador.com
  Password: admin123
  
Vendedor:
  Email: vendedor@cotizador.com
  Password: vendedor123
\`\`\`

## 📊 Estructura de Base de Datos

- **usuarios** - Sistema de usuarios con roles
- **proveedores** - Proveedores de servicios
- **productos** - Catálogo de productos/servicios
- **clientes** - Base de datos de clientes
- **cotizaciones** - Cotizaciones principales
- **cotizacion_items** - Items de cada cotización
- **plantillas_servicio** - Plantillas rápidas
- **plantilla_items** - Items de plantillas
- **cotizacion_historial** - Auditoría de cambios

## 🔨 Scripts disponibles

\`\`\`bash
npm run dev              # Desarrollo con nodemon
npm start                # Producción
npm run migrate          # Ejecutar migraciones
npm run migrate:rollback # Revertir última migración
npm run seed             # Llenar base de datos
\`\`\`

## 🛠️ Tecnologías

- **Express.js** - Framework web
- **MySQL2** - Driver MySQL
- **Knex.js** - Query builder & migraciones
- **JWT** - Autenticación
- **bcrypt** - Hash de contraseñas
- **Zod** - Validación de datos
- **Helmet** - Seguridad HTTP
- **Morgan** - Logger de requests
- **CORS** - Cross-origin

## 📝 Crear una cotización (Ejemplo)

\`\`\`bash
curl -X POST http://localhost:3001/api/cotizaciones \\
  -H "Authorization: Bearer <token>" \\
  -H "Content-Type: application/json" \\
  -d '{
    "cliente_id": 1,
    "proyecto": "Campaña Navideña 2024",
    "margen_utilidad": 35,
    "fecha_cotizacion": "2024-12-05",
    "items": [
      {
        "producto_id": 101,
        "producto_nombre": "Tarjetas de presentación",
        "cantidad": 1,
        "unidad": "millar",
        "precio_costo": 150
      },
      {
        "producto_id": 201,
        "producto_nombre": "Logo empresarial",
        "cantidad": 1,
        "unidad": "servicio",
        "precio_costo": 400
      }
    ]
  }'
\`\`\`

## 🐛 Troubleshooting

### Error de conexión a MySQL

\`\`\`bash
# Verificar que MySQL esté corriendo
mysql -u root -p

# Verificar credenciales en .env
cat .env
\`\`\`

### Error "Table doesn't exist"

\`\`\`bash
# Ejecutar migraciones
npm run migrate
npm run seed
\`\`\`

### Puerto 3001 en uso

\`\`\`bash
# Cambiar PORT en .env
PORT=3002
\`\`\`

## 📞 Soporte

Para problemas o preguntas, revisa los logs:

\`\`\`bash
# Local
npm run dev

# Docker
docker-compose logs -f backend
\`\`\`

## 🚀 Deployment

### Recomendaciones para producción:

1. Cambiar \`JWT_SECRET\` a algo seguro
2. Usar variables de entorno reales
3. Configurar SSL/HTTPS
4. Usar PM2 o similar para process management
5. Configurar backup automático de MySQL
6. Implementar rate limiting
7. Monitoreo con herramientas como New Relic

---

**¡Backend listo para usar!** 🎉
`;

// ============================================
// 📄 SCRIPT DE INSTALACIÓN RÁPIDA
// ============================================
const setupScript = \`
#!/bin/bash

echo "🚀 Instalando Sistema de Cotización - Backend"
echo "=============================================="
echo ""

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado"
    echo "👉 Instala Node.js desde: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js instalado: \$(node -v)"

# Instalar dependencias
echo ""
echo "📦 Instalando dependencias..."
npm install

# Copiar .env
if [ ! -f .env ]; then
    echo ""
    echo "📝 Creando archivo .env..."
    cp .env.example .env
    echo "✅ Archivo .env creado"
    echo "⚠️  IMPORTANTE: Edita el archivo .env con tus credenciales"
fi

# Preguntar si usar Docker
echo ""
read -p "¿Quieres usar Docker? (recomendado) [y/N]: " use_docker

if [[ \$use_docker == "y" || \$use_docker == "Y" ]]; then
    if ! command -v docker &> /dev/null; then
        echo "❌ Docker no está instalado"
        echo "👉 Instala Docker desde: https://docs.docker.com/get-docker/"
        exit 1
    fi
    
    echo ""
    echo "🐳 Iniciando con Docker..."
    docker-compose up -d
    
    echo ""
    echo "⏳ Esperando que MySQL inicie..."
    sleep 15
    
    echo ""
    echo "✅ Backend iniciado con Docker!"
    echo "📍 URL: http://localhost:3001"
    echo ""
    echo "Ver logs: docker-compose logs -f backend"
    echo "Detener: docker-compose down"
else
    echo ""
    echo "⚠️  Configuración manual necesaria:"
    echo ""
    echo "1. Instala MySQL 8.0+"
    echo "2. Crea la base de datos:"
    echo "   CREATE DATABASE cotizador_db;"
    echo "3. Edita .env con tus credenciales"
    echo "4. Ejecuta:"
    echo "   npm run migrate"
    echo "   npm run seed"
    echo "   npm run dev"
fi

echo ""
echo "🎉 ¡Instalación completa!"
\`;
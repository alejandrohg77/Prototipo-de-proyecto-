# StockControl - Propuesta Técnica y Estructural

## 1. Estructura de Carpetas Sugerida (PHP)
```text
/stockcontrol
│
├── /config
│   └── db.php              # Conexión a MySQL usando PDO
│
├── /public
│   ├── /css
│   │   └── styles.css      # Estilos personalizados
│   ├── /js
│   │   └── main.js         # Interacciones y validaciones
│   └── /img                # Activos visuales
│
├── /src
│   ├── /controllers        # Lógica de negocio
│   │   ├── AuthController.php
│   │   ├── ProductController.php
│   │   └── InventoryController.php
│   ├── /models             # Clases que representan las tablas
│   └── /views              # Plantillas HTML/PHP
│       ├── /layout
│       ├── /dashboard
│       └── /products
│
├── /vendor                 # Dependencias (Composer)
├── index.php               # Punto de entrada (Enrutador)
└── .htaccess               # Configuración de URL amigables
```

## 2. Diseño de Base de Datos (MySQL)
```sql
CREATE DATABASE IF NOT EXISTS stockcontrol;
USE stockcontrol;

-- Tabla de Usuarios
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    role ENUM('admin', 'staff') DEFAULT 'staff',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Productos
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sku VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    category VARCHAR(50),
    price DECIMAL(10, 2) NOT NULL,
    stock_quantity INT DEFAULT 0,
    min_stock INT DEFAULT 5,
    unit VARCHAR(20) DEFAULT 'unidad',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Movimientos (Entradas/Salidas)
CREATE TABLE inventory_movements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT,
    type ENUM('entry', 'exit') NOT NULL,
    quantity INT NOT NULL,
    reason VARCHAR(255),
    user_id INT,
    movement_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Tabla de Activos (Mobiliario, Equipos)
CREATE TABLE assets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    asset_tag VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    status ENUM('active', 'maintenance', 'retired') DEFAULT 'active',
    location VARCHAR(100),
    purchase_date DATE,
    value DECIMAL(10, 2)
);
```

## 3. Relación Requerimientos vs Módulos
- **RF-01: Registro de Productos** -> Módulo Productos
- **RF-02: Control de Stock** -> Módulo Movimientos
- **RF-03: Reportes de Inventario** -> Módulo Reportes
- **RF-04: Gestión de Usuarios** -> Módulo Perfil/Admin
- **RF-05: Inventario de Activos** -> Módulo Activos

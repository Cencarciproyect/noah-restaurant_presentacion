-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 05-03-2026 a las 14:42:00
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `noah_db`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categorias`
--

CREATE TABLE `categorias` (
  `id` int(11) NOT NULL,
  `codigo` varchar(50) NOT NULL,
  `nombre` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `categorias`
--

INSERT INTO `categorias` (`id`, `codigo`, `nombre`) VALUES
(1, 'entradas', 'ENTRADAS'),
(2, 'sushi', 'SUSHI'),
(3, 'fuerte', 'PLATOS FUERTES'),
(4, 'postres', 'POSTRES'),
(5, 'bebidas', 'Bebidas');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `galeria`
--

CREATE TABLE `galeria` (
  `id` int(11) NOT NULL,
  `img` varchar(255) NOT NULL,
  `comentario` text DEFAULT NULL,
  `estado` enum('pendiente','aprobado') NOT NULL DEFAULT 'aprobado'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `galeria`
--

INSERT INTO `galeria` (`id`, `img`, `comentario`, `estado`) VALUES
(1, 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80', 'Celebrando nuestro aniversario. ¡Los cócteles son de otro mundo!', 'aprobado'),
(2, 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', 'El ambiente más elegante de todo Santiago. Totalmente recomendado.', 'aprobado'),
(3, 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80', 'Cena de negocios con el equipo. El servicio fue impecable de principio a fin.', 'aprobado'),
(4, 'https://images.unsplash.com/photo-1577106263724-2c8e03bfe9cf?w=800&q=80', 'Ver al chef preparar los platos en vivo es una experiencia increíble.', 'aprobado'),
(5, 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=800&q=80', 'Mejor Margarita de Chinola de la ciudad. 10/10.', 'aprobado'),
(6, 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80', 'El Noah Roll es una parada obligatoria. Súper fresco.', 'aprobado'),
(8, 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80', 'El Wagyu se derretía en la boca. Volveremos muy pronto.', 'aprobado'),
(9, 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80', 'El postre Volcán de Chocolate es una locura. ¡Lo amamos!', 'aprobado');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `menu`
--

CREATE TABLE `menu` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `precio` decimal(10,2) NOT NULL,
  `categoria` varchar(50) NOT NULL,
  `img` varchar(255) DEFAULT 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=600&fit=crop',
  `destacado` tinyint(1) DEFAULT 0,
  `activo` tinyint(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `menu`
--

INSERT INTO `menu` (`id`, `nombre`, `descripcion`, `precio`, `categoria`, `img`, `destacado`, `activo`) VALUES
(1, 'Carpaccio de Res', 'Finas lonjas de solomillo, aceite de trufa, alcaparras y lascas de parmesano.', 750.00, 'entradas', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80', 1, 1),
(2, 'Croquetas de Jamón Ibérico', 'Tradicionales y cremosas, servidas con emulsión de tomate.', 450.00, 'entradas', 'https://images.unsplash.com/photo-1562967914-608f82629710?w=600&q=80', 0, 1),
(3, 'Ceviche Clásico', 'Pescado blanco marinado en leche de tigre con cebolla morada y cilantro.', 650.00, 'entradas', 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=600&q=80', 1, 1),
(4, 'Tuna Tartare', 'Atún fresco de aleta amarilla con aguacate y aderezo cítrico de sésamo.', 800.00, 'entradas', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80', 0, 1),
(5, 'Burrata a la Toscana', 'Queso burrata fresco sobre cama de rúcula y tomates Cherry confitados.', 950.00, 'entradas', 'https://images.unsplash.com/photo-1629904853716-f0bc54eba481?w=600&q=80', 1, 1),
(6, 'Empanaditas de Cordero', 'Cuatro unidades rellenas de cordero braseado con salsa de yogur.', 550.00, 'entradas', 'https://images.unsplash.com/photo-1601050690597-df056fb04791?w=600&q=80', 0, 1),
(7, 'Pulpo al Olivo', 'Tentáculo de pulpo a la brasa con aceite de olivo y pimentón de la Vera.', 1200.00, 'entradas', 'https://images.unsplash.com/photo-1599321955419-78017ce52c82?w=600&q=80', 1, 1),
(8, 'Calamares Crujientes', 'Anillos de calamar fritos con salsa tártara casera y limón.', 600.00, 'entradas', 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80', 0, 1),
(9, 'Tostones con Ropa Vieja', 'Tostones de plátano verde coronados con carne de res desmenuzada.', 480.00, 'entradas', 'https://images.unsplash.com/photo-1541518763039-4b95c575a1c0?w=600&q=80', 0, 1),
(10, 'Dumplings de Camarón', 'Al vapor, servidos con salsa ponzu y cebollín fresco.', 580.00, 'entradas', 'https://images.unsplash.com/photo-1563245339-dfc209645f70?w=600&q=80', 1, 1),
(11, 'Noah Roll', 'Especialidad de la casa con salmón, queso crema y topping de aguacate.', 750.00, 'sushi', 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&q=80', 1, 1),
(12, 'Ebi Tempura Roll', 'Camarón tempurizado, pepino y sésamo con salsa anguila.', 680.00, 'sushi', 'https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=600&q=80', 0, 1),
(13, 'Spicy Tuna Roll', 'Atún picante, cebollín y mayonesa chipotle.', 720.00, 'sushi', 'https://images.unsplash.com/photo-1559461678-8c43c621032d?w=600&q=80', 0, 1),
(14, 'Dragon Roll', 'Anguila y pepino cubierto con finas lonjas de aguacate y salsa dulce.', 850.00, 'sushi', 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=600&q=80', 1, 1),
(15, 'California Premium', 'Kani, aguacate, pepino y masago.', 600.00, 'sushi', 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&q=80', 0, 1),
(16, 'Sashimi Mix', '9 piezas de cortes frescos: Atún, Salmón y Pescado Blanco.', 1100.00, 'sushi', 'https://images.unsplash.com/photo-1534422298391-e4f8c170db06?w=600&q=80', 1, 1),
(17, 'Nigiri Platter', 'Variedad de 6 piezas de nigiri seleccionadas por el Itamae.', 950.00, 'sushi', 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=600&q=80', 0, 1),
(18, 'Veggie Roll', 'Espárragos, aguacate, pepino y zanahoria con reducción de balsámico.', 550.00, 'sushi', 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4111?w=600&q=80', 0, 1),
(19, 'Tropical Roll', 'Coco crunch, mango, queso crema y salmón fresco.', 780.00, 'sushi', 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&q=80', 0, 1),
(20, 'Tsunami Roll', 'Roll frito tempura con mix de mariscos picantes por encima.', 820.00, 'sushi', 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=600&q=80', 1, 1),
(21, 'Wagyu A5 Steak', 'El corte más exclusivo de res japonesa servido con sales del mundo.', 4500.00, 'platos_fuertes', 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80', 1, 1),
(22, 'Salmón Glaseado Miso', 'Filete de salmón fresco con costra de sésamo y puré de guisantes.', 1350.00, 'platos_fuertes', 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80', 0, 1),
(23, 'Risotto de Hongos', 'Arroz cremoso con variedad de setas silvestres y aceite de trufa blanca.', 1100.00, 'platos_fuertes', 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80', 1, 1),
(24, 'Costillar de Cordero', 'Costillitas en costra de hierbas con risotto de parmesano.', 1800.00, 'platos_fuertes', 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80', 0, 1),
(25, 'Langosta Noah', 'Cola de langosta caribeña a la mantequilla de ajo y hierbas.', 2200.00, 'platos_fuertes', 'https://images.unsplash.com/photo-1559740038-f95240ab23b4?w=600&q=80', 1, 1),
(26, 'Pasta Frutti di Mare', 'Linguini con camarones, calamares y mejillones en salsa pomodoro.', 1250.00, 'platos_fuertes', 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', 0, 1),
(27, 'Pollo al Curry Rojo', 'Pechuga de pollo orgánica con curry tailandés y arroz jazmín.', 950.00, 'platos_fuertes', 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&q=80', 0, 1),
(28, 'Ribeye 16oz', 'Corte Certified Angus Beef a la parrilla con papas trufadas.', 2400.00, 'platos_fuertes', 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&q=80', 1, 1),
(29, 'Bacalao Confitado', 'Sobre cama de garbanzos y espinacas con aceite de ajo.', 1450.00, 'platos_fuertes', 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=600&q=80', 0, 1),
(30, 'Chivo Liniero Noah', 'Receta tradicional dominicana elevada con especias finas.', 1150.00, 'platos_fuertes', 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80', 1, 1),
(31, 'Volcán de Chocolate', 'Bizcocho tibio con corazón fundido y helado de vainilla.', 450.00, 'postres', 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&q=80', 1, 1),
(32, 'Cheesecake de Guayaba', 'Combinación suave de queso crema con dulce de guayaba criollo.', 380.00, 'postres', 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&q=80', 1, 1),
(33, 'Tiramisú Tradicional', 'Capas de bizcocho café y crema mascarpone con cacao.', 420.00, 'postres', 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80', 0, 1),
(34, 'Creme Brulée', 'Clásica crema de vainilla con capa de azúcar quemada crujiente.', 400.00, 'postres', 'https://images.unsplash.com/photo-1470333504114-8f97ad2195ed?w=600&q=80', 0, 1),
(35, 'Brownie con Helado', 'Chocolate intenso con nueces y tope de caramelo salado.', 350.00, 'postres', 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=600&q=80', 0, 1),
(36, 'Sorbetes de Frutas', 'Tres bolas de fruta natural: Chinola, Fresa y Limón.', 320.00, 'postres', 'https://images.unsplash.com/photo-1488900128323-21503983a07e?w=600&q=80', 0, 1),
(37, 'Pie de Limón', 'Base de galleta crujiente con crema cítrica y merengue suizo.', 380.00, 'postres', 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600&q=80', 0, 1),
(38, 'Milhojas de Manjar', 'Hojaldre crocante con dulce de leche y crema pastelera.', 400.00, 'postres', 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80', 1, 1),
(39, 'Pudin de Pan Premium', 'Receta de la abuela servida caliente con salsa de ron.', 350.00, 'postres', 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80', 0, 1),
(40, 'Tabla de Quesos', 'Selección de quesos europeos acompañados de mermelada y nueces.', 850.00, 'postres', 'https://images.unsplash.com/photo-1631451095765-2c91616fc9e6?w=600&q=80', 1, 1),
(41, 'Gin Tonic Premium', 'Ginebra seleccionada, tónica botánica y bayas de enebro.', 550.00, 'bebidas', 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=600&q=80', 1, 1),
(42, 'Margarita Chinola', 'Tequila blanco, triple sec y pulpa de maracuyá fresca.', 450.00, 'bebidas', 'https://images.unsplash.com/photo-1541807367-4b1852d7ca18?w=600&q=80', 1, 1),
(43, 'Old Fashioned', 'Borbón, amargo de Angostura y piel de naranja.', 500.00, 'bebidas', 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80', 0, 1),
(44, 'Limonada con Menta', 'Refrescante jugo de limón natural con hojas de menta fresca.', 200.00, 'bebidas', 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80', 0, 1),
(45, 'Sangría Noah', 'Vino tinto, frutas de estación y un toque secreto de la casa.', 400.00, 'bebidas', 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80', 1, 1),
(46, 'Copa de Vino Tinto', 'Cabernet Sauvignon seleccionado de nuestra cava.', 450.00, 'bebidas', 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80', 0, 1),
(47, 'Cerveza Artesanal', 'Variedad local y extranjera según disponibilidad.', 350.00, 'bebidas', 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=600&q=80', 0, 1),
(48, 'Mojito Clásico', 'Ron blanco, hierbabuena, azúcar y soda.', 400.00, 'bebidas', 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80', 0, 1),
(49, 'Agua con Gas Premium', 'Agua mineral gasificada de 500ml.', 150.00, 'bebidas', 'https://images.unsplash.com/photo-1548967036-d22330a1b9bc?w=600&q=80', 0, 1),
(50, 'Espresso Martini', 'Vodka, licor de café y café espresso recién colado.', 480.00, 'bebidas', 'https://images.unsplash.com/photo-1545438102-799c3991ffb2?w=600&q=80', 1, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `resenas`
--

CREATE TABLE `resenas` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `estrellas` int(11) NOT NULL,
  `comentario` text NOT NULL,
  `estado` enum('pendiente','aprobado','rechazado') DEFAULT 'pendiente',
  `fecha` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `resenas`
--

INSERT INTO `resenas` (`id`, `nombre`, `estrellas`, `comentario`, `estado`, `fecha`) VALUES
(1, 'Carlos Mendoza', 5, 'Una experiencia gastronómica inigualable. El Wagyu A5 estuvo espectacular y la atención de los meseros fue de primera. Definitivamente el mejor restaurante de Santiago.', 'aprobado', '2026-03-04 21:03:41'),
(2, 'Laura Guzmán', 5, 'Celebramos nuestro aniversario aquí y fue la mejor decisión. El ambiente es súper elegante, la música en su punto y los cócteles exquisitos.', 'aprobado', '2026-03-04 21:03:41'),
(3, 'José Pérez', 4, 'Muy buena comida y excelente presentación. El Noah Roll es súper fresco. El lugar estaba un poco lleno por ser sábado, pero la espera valió totalmente la pena.', 'aprobado', '2026-03-04 21:03:41'),
(4, 'Ana Rodríguez', 5, 'La fusión de sabores es impresionante. Probamos las Croquetas de Jamón Ibérico y el Salmón Glaseado. La atención a los detalles hace que te sientas especial.', 'aprobado', '2026-03-04 21:03:41'),
(5, 'Miguel Santos', 5, 'El Risotto de Hongos es una obra de arte. Recomiendo 100% este lugar para cenas de negocios o citas románticas. ¡Volveré pronto!', 'pendiente', '2026-03-04 21:03:41');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `reservas`
--

CREATE TABLE `reservas` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `telefono` varchar(20) NOT NULL DEFAULT '',
  `fecha` date NOT NULL,
  `hora` time NOT NULL,
  `personas` int(11) NOT NULL,
  `estado` varchar(20) DEFAULT 'pendiente',
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp(),
  `zona` varchar(50) NOT NULL DEFAULT 'salon'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `reservas`
--

INSERT INTO `reservas` (`id`, `nombre`, `telefono`, `fecha`, `hora`, `personas`, `estado`, `fecha_creacion`, `zona`) VALUES
(1, 'Engels Garcia', '', '2026-03-05', '20:30:00', 2, 'pendiente', '2026-03-03 18:49:00', 'terraza'),
(2, 'Engels Garcia', '8293182300', '2026-03-17', '15:20:00', 5, 'pendiente', '2026-03-05 13:20:23', 'terraza'),
(3, 'QWEQ', '121312434', '2026-03-06', '17:25:00', 3, 'pendiente', '2026-03-05 13:25:16', 'salon'),
(4, 'pepe', '28956555885', '2026-04-01', '21:45:00', 2, 'pendiente', '2026-03-05 13:30:39', 'salon');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `usuario` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `rol` enum('admin','mesero') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `usuario`, `password`, `rol`) VALUES
(1, 'admin', '$2y$10$H.BfsbmHczhQJxF.FV9kueFSsJ30EAZ3zPd4BRm3IthG.B11eCGmO', 'admin'),
(2, 'mesero', '$2y$10$wn7rU4GFqtQtspCH5KoOgOjOmehF.GfmVb3GBbr3uo/fIgaXZKYqu', 'mesero');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `codigo` (`codigo`);

--
-- Indices de la tabla `galeria`
--
ALTER TABLE `galeria`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `menu`
--
ALTER TABLE `menu`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `resenas`
--
ALTER TABLE `resenas`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `reservas`
--
ALTER TABLE `reservas`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `usuario` (`usuario`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categorias`
--
ALTER TABLE `categorias`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `galeria`
--
ALTER TABLE `galeria`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `menu`
--
ALTER TABLE `menu`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=51;

--
-- AUTO_INCREMENT de la tabla `resenas`
--
ALTER TABLE `resenas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `reservas`
--
ALTER TABLE `reservas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

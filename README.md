# 🧩 Proxy Cache Backend (NestJS CLI)

## 📌 Descripción general

Este proyecto implementa un servidor proxy HTTP con caché en memoria, iniciado mediante una herramienta CLI, construido con **NestJS**..

El proxy actúa como intermediario entre los clientes y un servidor de origen (por ejemplo `https://dummyjson.com`). Su objetivo es reducir la cantidad de llamadas repetidas al backend real, mejorando el rendimiento y reduciendo costos.

---

## Problema que resuelve

En aplicaciones SaaS o APIs con alta carga de lectura, es común que muchos usuarios realicen **las mismas consultas repetidamente** (por ejemplo, listar productos).

Sin un proxy con caché:

- Cada solicitud llega al backend real
- Aumenta la latencia
- Se incrementa la carga del servidor
- Se pueden superar límites de rate-limit o aumentar costos

### ✅ Solución

Este backend:

- Cachea las respuestas en memoria
- Devuelve respuestas desde caché si la misma request se repite
- Solo reenvía la solicitud al servidor real cuando no existe en caché

---

## 🔄 Flujo de funcionamiento

1. El cliente hace una request (ej: `GET /products`)
2. El proxy revisa si existe en caché (`GET:/products`)
3. Si existe:
   - Responde inmediatamente desde memoria
4. Si no existe:
   - Reenvía la request al servidor origen
   - Guarda la respuesta en caché
   - Devuelve la respuesta al cliente

---

## 🛠️ Tecnologías usadas

- Node.js
- NestJS
- Axios (`@nestjs/axios`)
- nest-commander (CLI)

---

## Instalación y uso

### Clonar el repositorio

```bash
git clone <repo-url>
cd proxy-cache-backend
```

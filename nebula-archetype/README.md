# Nebula Archetype — Arquetipo Maven

Arquetipo Maven base para generar nuevos microservicios Nebula con la estructura estándar del proyecto.

## ¿Qué es un arquetipo Maven?
Una plantilla reutilizable que genera automáticamente la estructura de carpetas, pom.xml y clases base de un nuevo microservicio, garantizando consistencia entre todos los servicios del proyecto.

## Estructura que genera
```
nuevo-microservicio/
├── pom.xml                          # Spring Boot 3.3 + Java 21
└── src/
    └── main/
        └── java/{package}/
            └── Application.java     # Clase principal Spring Boot
```

## Cómo instalar el arquetipo localmente
```bash
cd nebula-archetype
mvn install
```

## Cómo generar un nuevo microservicio
```bash
mvn archetype:generate \
  -DarchetypeGroupId=cl.nebula \
  -DarchetypeArtifactId=nebula-archetype \
  -DarchetypeVersion=1.0.0 \
  -DgroupId=cl.nebula \
  -DartifactId=nebula-ms-nuevo \
  -Dpackage=cl.nebula.nuevo \
  -DservicePort=8083
```

## Microservicios generados con este arquetipo
- `nebula-ms-inventario` (puerto 8081)
- `nebula-ms-pedidos` (puerto 8082)

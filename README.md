# Sistema de Gestión de Incidencias - CI/CD

![Version](https://img.shields.io/badge/version-1.1.0-blue)
![Tests](https://img.shields.io/badge/tests-18%20passed-brightgreen)
![CI/CD](https://github.com/Jose2401jj/Sistema-Incidencias-CICD/actions/workflows/deploy.yml/badge.svg)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)

## 1. Descripción del proyecto

Aplicación web desarrollada para registrar, visualizar, buscar y gestionar incidencias reportadas por los usuarios.

El proyecto corresponde a la asignatura Gestión de la Configuración del Software de la Universidad Estatal de Milagro (UNEMI).

Su propósito es aplicar los principios de integración continua, despliegue continuo, pruebas automatizadas, gestión de versiones, variabilidad y reutilización de software mediante Git, GitHub, GitHub Actions y GitHub Pages.

## 2. Integrantes

| Integrante | Usuario de GitHub |
|---|---|
| Jose Manuel Sanchez Puga | Jose2401jj |
| Steven Ricardo Garcia | Sgarcia27 |
| Elkin Salvatierra | Elkinv |
| Ricardo Diaz | Ricardo14Diaz |

## 3. Funcionalidades

### Funcionalidades comunes

- Registro de incidencias.
- Visualización del listado de incidencias.
- Búsqueda dinámica por título.
- Asignación de estados: Abierta, En proceso y Cerrada.
- Validación de campos obligatorios.
- Generación automática de identificadores consecutivos.

### Funcionalidades Premium

- Reportes estadísticos.
- Contadores de incidencias por estado.
- Filtrado de incidencias por estado.
- Exportación de incidencias a CSV.

## 4. Gestión de variabilidad

La aplicación implementa dos variantes mediante feature flags, utilizando una única base de código.

| Característica | Básica | Premium |
|---|:---:|:---:|
| Registro de incidencias | Sí | Sí |
| Listado de incidencias | Sí | Sí |
| Búsqueda por título | Sí | Sí |
| Asignación de estado | Sí | Sí |
| Reportes estadísticos | No | Sí |
| Filtro por estado | No | Sí |
| Exportación CSV | No | Sí |

El archivo `config.js` centraliza las configuraciones de las variantes y permite habilitar o deshabilitar las funcionalidades adicionales.

La selección de variantes es mutuamente excluyente (XOR): el usuario selecciona la versión Básica o Premium.

## 5. Reutilización de software

Ambas variantes reutilizan la misma estructura, interfaz gráfica y lógica de negocio.

La separación de responsabilidades permite mantener una única base de código, reducir la duplicación y facilitar el mantenimiento y la incorporación de nuevas funcionalidades.

## 6. Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| HTML5 | Estructura del aplicativo |
| CSS3 | Diseño de la interfaz gráfica |
| JavaScript | Lógica de negocio y funcionalidades |
| Node.js 24 | Entorno de ejecución de pruebas |
| npm | Gestión de dependencias |
| Jest | Pruebas automatizadas |
| Git | Control de versiones |
| GitHub | Repositorio y colaboración |
| GitHub Actions | Automatización CI/CD |
| GitHub Pages | Publicación del aplicativo |
| Draw.io | Modelado de diagramas |

## 7. Estructura del proyecto

```text
Sistema-Incidencias-CICD/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── tests/
│   ├── incidencias.test.js
│   ├── config.test.js
│   └── premium.test.js
├── app.js
├── config.js
├── incidencias.js
├── index.html
├── styles.css
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 8. Instalación y ejecución local

### Requisitos

- Git.
- Node.js 24.
- npm.
- Navegador web.

### Clonar el repositorio

```bash
git clone https://github.com/Jose2401jj/Sistema-Incidencias-CICD.git
cd Sistema-Incidencias-CICD
```

### Instalar dependencias

```bash
npm ci
```

### Ejecutar la aplicación

Abrir el archivo `index.html` en el navegador o utilizar Live Server desde Visual Studio Code.

### Ejecutar las pruebas automatizadas

```bash
npm test
```

## 9. Pruebas automatizadas

El proyecto utiliza Jest para verificar el comportamiento de la lógica de negocio, las configuraciones y las funcionalidades Premium.

| Suite de pruebas | Resultado |
|---|---|
| incidencias.test.js | PASS |
| config.test.js | PASS |
| premium.test.js | PASS |

Resultados de la versión 1.1.0:

- Suites aprobadas: 3 de 3.
- Pruebas aprobadas: 18 de 18.
- Pruebas fallidas: 0.
- Porcentaje de pruebas aprobadas: 100%.

## 10. Integración continua (CI)

El pipeline se encuentra configurado en `.github/workflows/deploy.yml`.

La integración continua ejecuta automáticamente las siguientes actividades:

1. Obtención del código fuente.
2. Configuración de Node.js 24.
3. Instalación de dependencias mediante npm ci.
4. Validación de archivos y sintaxis JavaScript.
5. Ejecución de pruebas automatizadas mediante Jest.
6. Construcción del aplicativo en el directorio dist.
7. Generación de un artefacto descargable.

El pipeline se ejecuta ante cambios en main, develop y feature/**, así como en Pull Requests dirigidos a main o develop.

También admite ejecución manual.

## 11. Despliegue continuo (CD)

El despliegue se realiza automáticamente mediante GitHub Pages.

Para publicar el aplicativo se deben cumplir las siguientes condiciones:

- La integración continua debe finalizar correctamente.
- Las pruebas automatizadas deben ser exitosas.
- La ejecución debe corresponder a la rama main.
- El evento no debe ser un Pull Request.

El despliegue utiliza los archivos generados durante la construcción del aplicativo.

## 12. Validación de fallos y recuperación

Se realizó una prueba controlada modificando intencionalmente el valor esperado de un identificador consecutivo.

El pipeline detectó el fallo, interrumpió la ejecución e impidió continuar con las etapas posteriores.

Posteriormente, se corrigió el valor esperado y se ejecutó nuevamente el pipeline, obteniendo un resultado exitoso.

Esta actividad permitió demostrar la detección automatizada de errores y la recuperación del proceso de integración continua.

## 13. Estrategia de ramas

| Rama | Propósito |
|---|---|
| main | Código estable y desplegado |
| develop | Integración de funcionalidades |
| feature/pruebas-ci | Implementación de pruebas y CI/CD |
| feature/variabilidad | Implementación de variantes |
| docs/documentacion-final | Actualización de documentación |

Los cambios se desarrollan en ramas independientes, se integran mediante Pull Requests hacia develop y posteriormente se incorporan a main.

## 14. Pull Requests

| PR | Descripción | Estado |
|---|---|---|
| #1 | Implementación de pruebas automatizadas e integración continua | Merged |
| #2 | Integración de la versión estable y despliegue continuo | Merged |
| #3 | Implementación de variantes Básica y Premium | Merged |
| #4 | Integración y despliegue de la versión 1.1.0 | Merged |

## 15. Historial de versiones

### v1.0.0 - Primera versión estable

- Registro, listado y búsqueda de incidencias.
- Validación de campos obligatorios.
- Seis pruebas automatizadas.
- Integración continua mediante GitHub Actions.
- Generación de artefactos.
- Despliegue continuo mediante GitHub Pages.

### v1.1.0 - Variabilidad y reutilización del software

- Implementación de las variantes Básica y Premium.
- Gestión de variabilidad mediante feature flags.
- Reportes estadísticos.
- Filtrado por estado.
- Exportación CSV.
- Mejoramiento de la interfaz gráfica.
- Incorporación de 12 nuevas pruebas automatizadas.
- Actualización del pipeline CI/CD.
- Despliegue exitoso de ambas variantes.

## 16. Convenciones de commits

Se utilizan prefijos descriptivos para identificar los cambios realizados:

- feat: nuevas funcionalidades.
- fix: corrección de errores.
- test: implementación o modificación de pruebas.
- ci: configuración de integración y despliegue continuo.
- docs: actualización de documentación.
- style: cambios visuales.
- refactor: reorganización del código.

## 17. Resultados obtenidos

| Indicador | Resultado |
|---|---|
| Versiones publicadas | 2 |
| Variantes implementadas | 2 |
| Suites de pruebas aprobadas | 3 |
| Pruebas automatizadas exitosas | 18 |
| Porcentaje de pruebas aprobadas | 100% |
| Duración del pipeline de la versión 1.1.0 | 39 segundos |
| Integración continua | Exitosa |
| Despliegue continuo | Exitoso |

## 18. Alcance y limitaciones

El aplicativo constituye un proyecto académico de demostración de CI/CD y variabilidad de software.

Las variantes Básica y Premium representan configuraciones funcionales y no constituyen un sistema comercial de licencias o control de acceso.

La aplicación no dispone de un servidor de base de datos centralizado ni sincronización de incidencias entre usuarios.


## Diagramas técnicos del proyecto

### Modelo de características

El modelo representa las funcionalidades obligatorias y opcionales de las variantes Básica y Premium, utilizando una única base de código.

![Modelo de características](docs/Modelo_de_caracteristicas.drawio.png)

### Diagrama de integración y despliegue continuo

Representa el proceso automatizado de GitHub Actions, incluyendo construcción, pruebas, detección de fallos, generación de artefactos y despliegue en GitHub Pages.

![Diagrama del pipeline CI/CD](docs/Diagrama_pipeline_CICD.drawio.png)

---

## 19. Enlaces del proyecto

- [Repositorio GitHub](https://github.com/Jose2401jj/Sistema-Incidencias-CICD)
- [Aplicativo desplegado](https://jose2401jj.github.io/Sistema-Incidencias-CICD/)
- [GitHub Actions](https://github.com/Jose2401jj/Sistema-Incidencias-CICD/actions)
- [Pull Requests](https://github.com/Jose2401jj/Sistema-Incidencias-CICD/pulls)
- [Historial de Releases](https://github.com/Jose2401jj/Sistema-Incidencias-CICD/releases)
- [Repositorio original](https://github.com/Ricardo14Diaz/Sistema-incidencias)

---

Universidad Estatal de Milagro (UNEMI)

Gestión de la Configuración del Software - 2026

# 📊 Motor de Auditoría Financiera ART (Mock)

![Status](https://img.shields.io/badge/Status-Completado-success)
![Stack](https://img.shields.io/badge/Stack-Vanilla_JS%20%7C%20HTML5%20%7C%20CSS3-f0db4f)

Herramienta *standalone* de procesamiento en el cliente, desarrollada para automatizar el cálculo, validación y auditoría de reintegros por Incapacidad Laboral Temporal (ILT). 

El sistema parsea dinámicamente archivos XML crudos, extrae los salarios base y cruza la información con el índice financiero público **RIPTE** (Remuneración Imponible Promedio de los Trabajadores Estables). El resultado es la detección algorítmica de diferencias de liquidación entre lo abonado por la entidad empleadora y lo reintegrado por la aseguradora de riesgos.

> 🔒 **Nota de Compliance:** Esta es una versión sanitizada (White-label) del código en producción. La lógica matemática, el parseo de nodos y la generación del Data-Grid son reales, pero los textos institucionales, las variables de entorno y las tablas de costos fijos han sido reemplazados por datos de prueba (*Mock Data*) para proteger la confidencialidad.

## 🚀 Funcionalidades Principales

* **Parseo XML Nativo:** Lectura y extracción de datos jerárquicos directamente en el navegador utilizando `DOMParser`.
* **Motor de Cálculo Multi-Período:** Ordenamiento cronológico de meses y aplicación de fórmulas financieras proporcionales.
* **Ajuste Inflacionario (RIPTE):** Integración de índices públicos para proyectar la deuda actualizada al mes de cobro.
* **Generación de Data-Grid:** Creación dinámica de un reporte estructurado y anónimo, optimizado para impresión o exportación a PDF.
* **Arquitectura Modular:** Separación estricta de responsabilidades (Estructura, Estilos y Lógica). Sin dependencias externas ni frameworks pesados.

## 🛠️ Cómo probarlo localmente

Al ser una aplicación procesada 100% del lado del cliente, no requiere instalación de dependencias ni levantar un servidor local.

1. Clonar el repositorio.
2. Abrir el archivo `index.html` en cualquier navegador web moderno.
3. Para probar el motor de cálculo, utilizar los archivos de prueba provistos en la raíz del proyecto (`mock_noviembre_2025.xml` y `mock_diciembre_2025.xml`).
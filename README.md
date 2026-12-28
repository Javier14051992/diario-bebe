# Diario Bebé 🍼

Aplicación web libre y ligera para llevar un registro diario de las tomas de leche y los pañales de un bebé. Diseñada para el móvil, sin cuentas, sin suscripciones y sin enviar los registros a un servidor.

## Qué permite registrar

- Biberones: fecha, hora, cantidad en mililitros y tipo de leche.
- Lactancia directa: pecho izquierdo, derecho o ambos y duración aproximada.
- Pañales: pipí, popó o ambos.
- Resumen diario, historial por fecha, últimos registros y gráfico de los últimos siete días.
- Edición y eliminación de registros, notas opcionales y nombre personalizado.
- Copias de seguridad en JSON, importación de registros y exportación CSV.
- Modo oscuro según el sistema e instalación como aplicación web (PWA).

No se estima el volumen de leche ingerido mediante lactancia directa.

## Cómo usarlo en local

No requiere dependencias de JavaScript ni un servidor de base de datos. Clona el repositorio y ejecuta un servidor estático:

```bash
git clone https://github.com/Javier14051992/diario-bebe.git
cd diario-bebe
python3 -m http.server 8000
```

Abre `http://localhost:8000` en tu navegador. No es necesario instalar paquetes.

## Cómo instalarlo en el móvil

Sirve los archivos de este repositorio en un alojamiento estático con HTTPS (por ejemplo, GitHub Pages).

- **iPhone:** abre la aplicación en Safari, pulsa Compartir y selecciona «Añadir a pantalla de inicio».
- **Android:** abre la aplicación en Chrome y utiliza «Instalar aplicación» o «Añadir a pantalla de inicio», si aparece la opción.

La primera visita requiere conexión. El service worker almacena los archivos de la aplicación para permitir su apertura sin conexión cuando el navegador lo admite. En un móvil, usa siempre el mismo icono/navegador para consultar tus registros.

## Privacidad y almacenamiento

- Los datos y el nombre del bebé se guardan en el almacenamiento local del navegador (`localStorage`).
- No hay base de datos remota, cuentas, analítica ni servicios externos en el código de la aplicación.
- Los registros no se sincronizan entre dispositivos. Borrar los datos del navegador, desinstalar la aplicación o cambiar el dispositivo puede hacer que se pierdan.
- Realiza copias de seguridad periódicas desde la aplicación. Los archivos exportados pueden contener datos personales; consérvalos de forma segura y **no los subas al repositorio**.
- El proveedor de alojamiento puede registrar las solicitudes web habituales, pero la aplicación no transmite el contenido de los registros.

Esta aplicación es un registro personal, no un dispositivo médico ni una herramienta para diagnosticar problemas de salud o alimentación.

## Tecnología

HTML, CSS y JavaScript sin frameworks. El manifiesto y el service worker permiten su uso como PWA. El código está disponible bajo la licencia [MIT](LICENSE).

Las aportaciones, sugerencias y mejoras son bienvenidas mediante issues y pull requests.

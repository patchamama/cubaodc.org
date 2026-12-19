# Observatorio de Derechos Culturales

**Copia de reserva estática del sitio [cubaodc.org](https://www.cubaodc.org)**

[![Estado del sitio](https://raw.githubusercontent.com/patchamama/cubaodc.org/status/status.svg)](https://github.com/patchamama/cubaodc.org/blob/status/errors.md)

Probar la copia directamente en producción: **https://cubaodc.org/gh.html** · [Registro de errores](https://github.com/patchamama/cubaodc.org/blob/status/errors.md)

[![Copia en GitHub Pages](https://img.shields.io/badge/ver%20la%20copia-GitHub%20Pages-6b2f9b?style=for-the-badge&logo=github)](https://patchamama.github.io/cubaodc.org/)
[![Sitio en producción](https://img.shields.io/badge/sitio%20en%20producci%C3%B3n-cubaodc.org-241038?style=for-the-badge)](https://www.cubaodc.org)
[![Código fuente](https://img.shields.io/badge/c%C3%B3digo%20fuente-repositorio%20privado-555555?style=for-the-badge&logo=git&logoColor=white)](https://github.com/patchamama/ODC_Trabajo)

![WordPress](https://img.shields.io/badge/WordPress-Divi%205-21759b?style=flat-square&logo=wordpress&logoColor=white)
![HTML estático](https://img.shields.io/badge/salida-HTML%20est%C3%A1tico-e34f26?style=flat-square&logo=html5&logoColor=white)
![Páginas](https://img.shields.io/badge/p%C3%A1ginas-12-a46ac9?style=flat-square)
![Actualizado](https://img.shields.io/badge/actualizado-2026--12--19-2e7d32?style=flat-square)

## Enlaces

| Recurso | Dirección |
|---|---|
| Prueba de la copia en producción | https://cubaodc.org/gh.html |
| Registro de errores | https://github.com/patchamama/cubaodc.org/blob/status/errors.md |
| Copia estática publicada | https://patchamama.github.io/cubaodc.org/ |
| Sitio en producción | https://www.cubaodc.org |
| Fuentes (acceso privado) | https://github.com/patchamama/ODC_Trabajo |

## Para qué sirve

Mantiene el contenido accesible si el sitio principal no está disponible. Es de solo lectura.

## Cómo funciona el respaldo automático

Un flujo de GitHub Actions ([watch.yml](.github/workflows/watch.yml)) pide cada 10 minutos al sitio que se revise a sí mismo. Si el sitio detecta un problema, sirve la copia estática en lugar de WordPress. El flujo actualiza el indicador de arriba y anota los errores nuevos.

```mermaid
flowchart TD
    A[GitHub Actions<br/>cada 10 minutos] -->|petición autenticada| B[El sitio comprueba<br/>su propio estado]
    B --> C{Hay un problema?}
    C -->|No| D[Indicador verde]
    C -->|Sí| E[El hosting sirve<br/>la copia estática]
    E --> F[Indicador rojo]
    F --> G{Antes estaba bien?}
    G -->|Sí| H[Se anota en el registro<br/>y GitHub avisa por correo]
    G -->|No| I[No se repite la anotación]
```

| Indicador | Significado |
|---|---|
| Verde | El sitio funciona con normalidad |
| Amarillo | Respaldo activado a mano o actualización en curso |
| Rojo | Fallo del sitio, archivos alterados o sin respuesta |

El indicador muestra la última revisión hecha. GitHub puede retrasar las revisiones y guardar la imagen en caché unos minutos.

Si todo el hosting deja de responder, el respaldo local no puede actuar: esta copia en GitHub Pages sigue disponible en su propia dirección.

## Notas

- Todo se genera automáticamente a partir del sitio en producción. No editar a mano: los cambios se sobrescriben.
- El formulario de contacto no funciona en la copia; escribir a contacto@cubaodc.org.
- Las páginas llevan `noindex` para no competir con el sitio principal en los buscadores.

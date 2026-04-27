# PASSKEY // Generador de Contraseñas

Generador de contraseñas seguro con estética Matrix + sistema bancario. Minimalista, rápido y 100% client-side.

## Stack

| Tecnología | Versión | Uso |
|---|---|---|
| **Next.js** | 16 (App Router) | Framework principal |
| **React** | 19 | UI |
| **Tailwind CSS** | v4 | Estilos utilitarios |
| **shadcn/ui** | latest | Componentes (Slider, Checkbox, Card, etc.) |
| **base-ui** | (vía shadcn) | Primitivos accesibles |
| **JetBrains Mono** | (vía next/font) | Tipografía monoespaciada |
| **lucide-react** | latest | Iconos (Copy, Check, RefreshCw) |
| **TypeScript** | 5 | Tipado estático |

No se requieren dependencias adicionales. La aleatoriedad criptográfica usa `crypto.getRandomValues()` nativa del navegador/Node.js. La copia al portapapeles usa `navigator.clipboard.writeText()` nativa.

## Funciones

- **Slider de longitud** — Ajusta de 4 a 64 caracteres (default 16). La contraseña se regenera automáticamente al mover el control.
- **Selección de conjuntos de caracteres:**
  - `a–z` — Letras minúsculas
  - `A–Z` — Letras mayúsculas
  - `0–9` — Dígitos numéricos
  - `!@#` — Símbolos especiales
- **Regeneración automática** — La contraseña se actualiza en tiempo real al cambiar cualquier control.
- **Botón Refrescar** — Genera una nueva contraseña sin cambiar los parámetros actuales.
- **Botón Copiar** — Copia la contraseña al portapapeles; muestra ✓ de confirmación por 1.5s.
- **Indicador de fortaleza** — Barra de 3 niveles (WEAK / MEDIUM / STRONG) basada en longitud y variedad de caracteres.

## Instalación y desarrollo

```bash
# Instalar dependencias
pnpm install

# Servidor de desarrollo
pnpm dev

# Build de producción
pnpm build
pnpm start
```

Abrir [http://localhost:3000](http://localhost:3000).

## Diseño

Paleta **Matrix / Banking**: fondo negro (`#020c04`), verde Matrix (`#00ff9c`), tipografía JetBrains Mono. Fondo con grid y scanlines tenues para el efecto visual característico.

## Notas importantes

### Seguridad
- **Generación 100% client-side**: ningún dato se envía a ningún servidor.
- **`crypto.getRandomValues()`**: se usa la API criptográfica del navegador para garantizar aleatoriedad de calidad criptográfica. No se usa `Math.random()`.
- **Fisher-Yates con RNG criptográfico**: el shuffle también usa valores criptográficos para evitar sesgos.
- **Sin persistencia**: las contraseñas no se guardan en `localStorage`, `sessionStorage` ni cookies.
- **Sin telemetría**: no hay analytics, tracking ni reportes externos.

### Requisito para Copiar al portapapeles
`navigator.clipboard.writeText()` requiere un contexto seguro: **HTTPS** o **localhost**. En HTTP sobre dominio externo, el botón de copiar no funcionará.

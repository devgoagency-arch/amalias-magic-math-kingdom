# Amalia's Magic Math Kingdom 🦄✨

Juego web educativo 100 % en inglés, sin anuncios, pensado para tablet con lápiz (nivel transición a 2.º grado: sumas/restas de 2 dígitos con llevadas, lógica de adición/sustracción, saltos de conteo/grupos y reloj + historias cortas).

## 1. Desplegar en GitHub + Vercel (2 minutos)
1. Crea un repositorio privado en GitHub (por ejemplo `amalia-math-kingdom`) y sube todos los archivos de esta carpeta.
2. En **Vercel**, haz clic en **Add New Project**, importa tu repositorio y dale **Deploy** (no requiere comandos de build ni variables obligatorias).
3. Abre la URL de Vercel en **Chrome (Android)** o **Safari (iPad)** en la tablet de Amalia:
   - La **voz en inglés** funcionará de inmediato con el motor nativo del navegador.
   - Toca el menú del navegador → **Agregar a la pantalla principal / Add to Home Screen** para que quede instalada como app a pantalla completa.

## 2. Sincronización opcional con Supabase
Si quieres revisar el avance de Amalia desde tu celular:
1. Abre tu proyecto en **Supabase** → **SQL Editor** y ejecuta `supabase/schema.sql`.
2. Copia tu `Project URL` y `anon public key` en `supabase-config.js` y haz push a GitHub (Vercel redespliega automáticamente).
3. Abre la URL en tu celular y entra al botón **Parents** (PIN inicial: `1234`) para ver el avance sincronizado.

## 3. Despliegue actual
- GitHub (privado): https://github.com/devgoagency-arch/amalias-magic-math-kingdom
- Vercel (producción): https://amalias-magic-math-kingdom.vercel.app — cada push a `main` redespliega.

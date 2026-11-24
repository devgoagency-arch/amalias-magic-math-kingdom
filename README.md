# Amalia's Magic Math Kingdom 🦄✨

Juego web educativo 100 % en inglés, sin anuncios, pensado para tablet con lápiz (nivel transición a 2.º grado: sumas/restas de 2 dígitos con llevadas, lógica de adición/sustracción, saltos de conteo/grupos y reloj + historias cortas).

## 1. Desplegar en GitHub + Vercel (2 minutos)
1. Crea un repositorio privado en GitHub (por ejemplo `amalia-math-kingdom`) y sube todos los archivos de esta carpeta.
2. En **Vercel**, haz clic en **Add New Project**, importa tu repositorio y dale **Deploy** (no requiere comandos de build ni variables obligatorias).
3. Abre la URL de Vercel en **Chrome (Android)** o **Safari (iPad)** en la tablet de Amalia:
   - La **voz en inglés** funcionará de inmediato con el motor nativo del navegador.
   - Toca el menú del navegador → **Agregar a la pantalla principal / Add to Home Screen** para que quede instalada como app a pantalla completa.

## 2. Zona de padres
Botón **Parents** → PIN: `2019`. El progreso se guarda localmente en el navegador de la tablet.

### Supabase (no se usa)
El juego funciona 100 % local en una sola tablet; la sincronización con Supabase está desactivada (`supabase-config.js` vacío y el script de supabase-js comentado en `index.html`). `supabase/schema.sql` queda solo como referencia por si algún día se quiere sincronizar entre dispositivos.

## 3. Despliegue actual
- GitHub (privado): https://github.com/devgoagency-arch/amalias-magic-math-kingdom
- Vercel (producción): https://amalias-magic-math-kingdom.vercel.app — cada push a `main` redespliega.

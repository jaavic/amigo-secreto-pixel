# Amigo Secreto Pixel

Plataforma navideña para Javiera, Vicente, Dani y Marion: plaza animada con los personajes, sorteo secreto, adivinanza, juego personal, retos diarios, desafíos 1 vs 1 con revelación sorpresa, ropero con ropa navideña, ranking, premio especial y lista de deseos.

Es un sitio estático (HTML + JS, sin compilar) que usa **Supabase** para cuentas y datos, y se publica en **Netlify**.

## Qué hay en la carpeta

| Archivo | Para qué sirve |
|---|---|
| `index.html`, `css/`, `js/` | La plataforma (login, plaza, mi amigo, desafíos, ranking, perfil y ropero) |
| `js/chars.js` | Los personajes y toda la ropa navideña (lo usan también los juegos) |
| `config.js` | **Aquí van tus claves de Supabase** |
| `games/` | Los 4 juegos: `mama.html`, `vicente.html`, `piloto.html`, `ninfas.html` |
| `supabase/schema.sql` | Tablas, reglas de seguridad y funciones para pegar en Supabase |
| `netlify.toml` | Configuración de Netlify (no hay que tocarla) |

Sin claves en `config.js` la página funciona en **modo demo**: todo queda en ese navegador y puedes elegir cualquier jugador para probar los desafíos de ambos lados.

## 1. Crear la base de datos en Supabase (10 min)

1. Entra a [supabase.com](https://supabase.com), crea una cuenta y un proyecto nuevo (el plan gratis alcanza).
2. Abre `supabase/schema.sql` y revisa los 4 correos de la sección `PARTICIPANTES` (ya vienen con los correos reales). Javiera queda como administradora (`true`).
3. En Supabase ve a **SQL Editor → New query**, pega todo el archivo y presiona **Run**.
   - Si más adelante quieres borrar todo y empezar de cero, vuelve a correrlo (¡borra los datos!).
   - Para cambiar un correo después: `update players set email='nuevo@correo.com', user_id=null where id='dani';`
4. Ve a **Project Settings → API** y copia:
   - `Project URL`
   - la clave `anon` `public`
5. Pégalas en `config.js`:

```js
window.ASP_CONFIG = {
  SUPABASE_URL: 'https://xxxxxxxx.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOi...',
};
```

La clave `anon` está hecha para ir en la página; la seguridad la ponen las reglas (RLS) del `schema.sql`. **Nunca** pongas la clave `service_role`.

## 2. Publicar en Netlify (5 min)

1. Entra a [app.netlify.com/drop](https://app.netlify.com/drop) y arrastra **la carpeta completa** (la que tiene `index.html`).
2. Netlify te da una dirección tipo `https://nombre-raro.netlify.app`. Puedes cambiarle el nombre en *Site configuration → Change site name*.
3. Para actualizar más adelante: *Deploys → arrastra la carpeta de nuevo*.

## 3. Conectar el login por correo

En Supabase:

1. **Authentication → URL Configuration**
   - *Site URL*: tu dirección de Netlify (ej: `https://amigo-secreto-pixel.netlify.app`)
   - *Redirect URLs*: agrega la misma dirección.
2. (Recomendado) **Authentication → Email Templates → Magic Link**: agrega el código en el texto para poder entrar también escribiendo los 6 dígitos (útil en el celular si el link se abre en otra app):

```html
<h2>Amigo Secreto Pixel</h2>
<p><a href="{{ .ConfirmationURL }}">Entrar</a></p>
<p>O escribe este código: <b>{{ .Token }}</b></p>
```

El correo gratis de Supabase tiene un límite bajo de envíos por hora; para 4 personas alcanza. Si se topan con el límite, esperen un rato o configuren su propio SMTP en *Authentication → Emails*.

## Cómo funciona

- **Cuentas**: cada persona entra con su correo. La primera vez, su cuenta queda amarrada a su participante. Si entra un correo que no está en la lista, no puede ver nada.
- **Administradora**: Javiera (columna `is_admin` en `players`). Solo ella puede lanzar el sorteo y cambiar los ajustes del concurso.
- **Sorteo del amigo secreto**: Javiera aprieta el botón una sola vez (en *Mi Amigo* o en *Perfil › Administración*). La base de datos arma el sorteo al azar, sin que nadie se toque a sí mismo, y cada persona solo puede leer **su propia** asignación (ni siquiera Javiera ve las demás). Todo se revela al cierre del concurso.
  - Ojo: quien sea dueño del proyecto de Supabase puede abrir la tabla `assignments` desde el panel. Si eres tú, simplemente no la mires 😉.
- **¿Quién crees que es tu amigo secreto?**: cada uno elige a una persona (sin pistas) y puede cambiarla hasta el cierre. Al cierre, quien le achunta suma +150 en el ranking general.
- **Tu juego**: cada uno solo puede jugar su propio juego en modo normal.
- **Desafíos 1 vs 1**: eliges a otra persona y juegas **su** juego, un solo intento; tu puntaje queda escondido. Después el dueño del juego juega su intento y se revela el ganador con una animación. Si alguien abandona a la mitad, queda con 0 (también si cierra la página: a los 20 minutos se cierra solo).
- **Ropa navideña y ropero**: se ganan prendas al jugar (1 de bienvenida, 1 cada 120 pts de progreso, 1 por cada desafío ganado y hasta 3 por ser constante). Aparecen como regalos para abrir y se usan en *Perfil › Ropero*. El personaje se ve con su ropa en la plaza del inicio y dentro de su juego.
- **Regalarle ropa a tu amigo secreto**: después del sorteo puedes mandarle prendas de tu ropero; le llegan como "de tu amigo secreto", sin tu nombre (la base de datos no le muestra quién la mandó).
- **Premio especial**: es un fondo aparte del regalo del amigo secreto. Cada uno anota cuánto aportó y con el total se compran dos premios: uno para el 1º y otro para el 2º lugar del ranking general (el % y la descripción de cada premio se ajustan en *Perfil › Administración*).
- **Puntos**:
  - *Progreso*: puntaje ÷ referencia del juego × 100 (máx. 200). Cuenta la mejor partida de cada día.
  - *Retos del día*: 2 por persona, +40 cada uno.
  - *Desafíos*: +10 por jugar, +120 si ganas de visitante, +60 si defiendes tu juego, +40 cada uno si empatan. Se pueden tener hasta 3 desafíos sin responder con cada persona.
  - *Adivinanza*: +150 si le achuntas a tu amigo secreto (se suma al cierre).
  - *General* = Progreso + Desafíos + Adivinanza.
- **Desafío principal: el easter egg**: en el inicio cada uno responde "¿Encontraste el easter egg?" (Sí/No) y, si dice que sí, escribe qué encontró. Se guarda en la tabla `egg_reports` (el texto solo lo ven quien lo escribió y Javiera). Javiera lo aprueba o rechaza en *Perfil › Administración*. Ranking por orden de hallazgo aprobado: +100, +60, +40 y +20 pts. Las pistas se revelan solas: lunes 21, martes 22 y miércoles 23.
- **El secreto** (no se lo cuentes a nadie 🤫): tocar las nubes de la plaza. 1 vez: se mueven. 2: llueve. 3: nieva. 4: se abre el cielo y aparecen Albert, Charlie, Ada y Enzo con alitas, que se pueden tocar y les dicen cosas lindas a cada jugador. Desde ahí también conversan con Bianca, Teo, Ayún y Paris, que viven en la plaza. Se guarda en ese navegador: queda abierto para quien lo descubrió.
- **Calibración**: en *Perfil › Administración* se puede cambiar la referencia de cada juego si uno resulta más fácil que otro.

## Partir de cero (antes de empezar el concurso de verdad)

1. En Supabase, vuelve a correr `supabase/schema.sql` completo (con los 4 correos reales). Borra todas las partidas, desafíos, regalos, deseos, sorteo y respuestas del easter egg, y deja los ajustes por defecto.
2. Al abrir la página, cada celular detecta que es una temporada nueva y borra solo lo que tenía guardado (récords locales, avisos vistos, el secreto de las nubes, etc.).
3. Las cuentas de correo de Supabase (Authentication → Users) se pueden quedar: al entrar, cada correo se vuelve a asociar solo con su participante.
4. Revisa en *Perfil › Administración* la fecha de cierre y la meta del fondo. El sorteo queda pendiente hasta que Javiera lo lance.

## Subirlo con GitHub + Netlify

1. Crea un repositorio en GitHub y sube el contenido de esta carpeta (o solo el `index.html` si usas la versión de un solo archivo).
2. En Netlify: *Add new site → Import an existing project → GitHub* y elige el repositorio. No hay comando de build; la carpeta a publicar es la raíz (`.`), ya configurado en `netlify.toml`.
3. Cada vez que subas un cambio a GitHub, Netlify lo publica solo.

## Límites que conviene saber

- Los juegos corren en el navegador, así que alguien con conocimientos técnicos podría inventar un puntaje. La base de datos sí impide jugar desafíos dos veces, ver el puntaje escondido del otro o escribir en nombre de otra persona.
- Si ya habías corrido una versión anterior del `schema.sql`, vuelve a correrlo completo (borra los datos de prueba).
- La fecha de cierre por defecto es el 24 de diciembre de 2026 a las 20:00 (hora de Chile); se cambia en *Premio → Ajustes*.

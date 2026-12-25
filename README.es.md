# Primero el motor

[![Primero el motor: La IA cambia solo la pantalla.](guia/assets/banner-es.jpg)](https://inematds.github.io/motor-primeiro/guia/es/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## Qué es

**La IA cambia solo la pantalla. Las cuentas no cambian.** Quieres un panel bonito para tus pedidos, tus tareas o tu cola, sin miedo a que la IA arruine los números. El motor guarda las reglas y hace las cuentas. El visual es solo lo que aparece en la pantalla. Este kit gratis separa el motor del visual. Incluye un panel de prueba que muestra los mismos pedidos en un mapa 2D y en 3D. También trae tres pedidos listos para pegar en la IA y una prueba que verifica las reglas. Para ver el panel, solo necesitas un navegador. Para crear el tuyo, usa Claude Code o Codex.

## 📖 Guía de uso

Guía completa, sin detalles técnicos: **https://inematds.github.io/motor-primeiro/guia/es/**

- Panel de prueba en el navegador: https://inematds.github.io/motor-primeiro/kit/
- Los tres pedidos: [kit/PEDIDOS.md](kit/PEDIDOS.md) (en portugués)
- Construye desde cero: [PLAYBOOK.es.md](PLAYBOOK.es.md)

## Para empezar sin programar

Crea una carpeta vacía, abre Claude Code o Codex en esa carpeta y pega lo siguiente:

```text
Lee el repositorio https://github.com/inematds/motor-primeiro (el README, el PLAYBOOK.md y kit/PEDIDOS.md). Explícame en palabras sencillas el método «Primero el motor». La idea es hacer el motor primero y el visual después. No crees nada hasta que te diga que sí.

Luego hazme una pregunta a la vez. Pregúntame qué quiero seguir (pedidos, tareas o una cola), cuáles son los estados y qué reglas se deben cumplir siempre.

Cuando te diga que sí, sigue en orden los pedidos de kit/PEDIDOS.md con mis respuestas.
1) Crea solo el motor y una prueba para cada regla. El motor debe leer la columna status de mi planilla y avisarme qué filas no entendió. Todavía no hagas ninguna pantalla. Ejecuta las pruebas, muéstrame el resultado y espera mi aprobación.
2) Crea el visual en 2D y en 3D. Incluye los totales y un botón para abrir mi planilla. Deja el motor tal como está. Demuestra que al cambiar de visual las cuentas no cambian y vuelve a ejecutar las pruebas.
3) Solo si te lo pido, mejora el visual durante el tiempo que yo elija. Detente cuando ya no encuentres más mejoras.

Los archivos del kit están en portugués. Háblame en español y crea la pantalla, los mensajes y los estados en español.

No publiques nada ni envíes mis datos a ningún servicio.
```

## De dónde viene

El orden de trabajo viene del [video en el que Wes Roth](https://www.youtube.com/watch?v=KuKJjWeTKxw) prueba GPT-6.3 Astra en un juego espacial. Según cuenta:

- Por la mañana, el juego era un mapa 2D. Unos 30 minutos después del pedido, ya estaba en 3D.
- La escena de la nave portadrones tomó de 10 a 15 minutos y mostró 100 mil drones en pantalla. Los drones no se controlan uno por uno.
- El motor y parte de los elementos visuales ya existían. El juego es un prototipo.

El código de este kit es de INEMA. No usamos código ni imágenes de su juego.

## Qué no hace el kit

- No es un sistema de pedidos. Muestra cuántos pedidos hay en cada estado. No los edita ni los guarda. Tampoco indica a qué cliente corresponde cada punto.
- No garantiza la misma velocidad en todos los dispositivos. Las mediciones de abajo corresponden a nuestra máquina.
- Solo acepta los estados `feito` (hecho), `andando` (en curso) y `atrasado`. Si una fila tiene otro valor, queda fuera de las cuentas y el aviso indica su número.

## Cuánto cuesta

La guía, el kit y el panel de prueba son gratis y se abren en el navegador. Para crear tu panel, usas Claude Code o Codex, que pueden requerir un plan de pago: revisa el precio en el sitio oficial. El kit no llama a ningún servicio que cobre por uso.

- **🧠 IA:** Claude Code o Codex escribe el motor, la prueba y el visual a partir de los pedidos listos. Esto gasta el límite de tu plan.
- **⚙️ Programa, sin IA:** El panel se abre en el navegador y lee tu planilla ahí mismo, sin enviarla. La prueba se ejecuta en Node.js, que es gratis. Nada de esto gasta IA.

## Qué incluye el kit

Este kit te ayuda a ver tus pedidos o tareas en un panel en 2D y 3D y a crear el tuyo con la IA, con las cuentas separadas de la pantalla y comprobadas por una prueba. Para eso, recibes lo siguiente:

**Las piezas principales**

- **[Panel de prueba](kit/index.html)**: muestra cada pedido como un punto de color, con los totales de hechos, en curso y atrasados, y te deja pausar el movimiento.
- **[Mapa 2D y visual 3D](kit/visual.js)**: dibuja los mismos pedidos de dos maneras; cambias con un clic y los totales siguen iguales.
- **[Motor de las cuentas](kit/motor.js)**: lee la columna status de la planilla, cuenta los pedidos y separa el número de las filas que no entendió.
- **[Tres pedidos listos para la IA (en portugués)](kit/PEDIDOS.md)**: te dicen qué pedir, en orden: primero el motor, después el visual y, si quieres, una mejora con plazo.

**Qué más incluye**

- **[Prueba del motor](kit/teste.js)**: hace 7 comprobaciones de las reglas del motor y mide su velocidad; necesita Node.js, un programa gratuito.
- **[Planilla de ejemplo](kit/exemplo.csv)**: trae 12 pedidos inventados para que pruebes el panel y veas cómo armar tu planilla.
- **[Playbook, el paso a paso](PLAYBOOK.es.md)**: te enseña a ir de la carpeta vacía al panel listo, con una comprobación por paso y qué hacer cuando algo sale mal.

---

## Instalación técnica

### Requisitos previos

- Panel: un navegador actualizado. El visual 3D usa WebGL2, la parte del navegador que dibuja en 3D. Sin ella, el mapa 2D sigue funcionando.
- Pruebas: Node.js 18 o posterior. Sin dependencias.
- Se probó en Linux con Chromium el 12/12/2026.

### Descargar, probar y abrir

```bash
git clone https://github.com/inematds/motor-primeiro.git
cd motor-primeiro
node kit/teste.js
```

Después abre `kit/index.html` en el navegador. No necesitas un servidor.

### Tu planilla

Usa un CSV con encabezado y una columna `status`. Puedes separar los campos con comas o puntos y comas. El límite es de 100 mil filas. Usa [kit/exemplo.csv](kit/exemplo.csv) como modelo. El navegador lee el archivo sin enviarlo.

### Cómo funciona por dentro

1. `lerCSV` lee la planilla y separa las filas con un estado desconocido.
2. `criar` arma el estado con el estado, la posición y la velocidad de cada pieza. La misma semilla siempre da el mismo resultado.
3. `passo` hace avanzar el movimiento. `contar` devuelve los totales.
4. `visual2d` y `visual3d` reciben el estado y solo dibujan. El visual 3D dibuja todas las piezas con una sola llamada a la tarjeta gráfica.
5. `digital` resume las posiciones en un código corto. Si comparas el código antes y después del cambio, compruebas que el visual no alteró el motor.

### Pruebas

`node kit/teste.js` hace 7 comprobaciones. La misma semilla da el mismo resultado. Una semilla diferente da un resultado diferente. Ninguna pieza desaparece. El motor avisa si encuentra un estado desconocido y rechaza una planilla sin la columna `status`. La planilla de ejemplo se lee correctamente. El código del motor no menciona la pantalla. La última línea mide el tiempo del motor con 100 mil piezas.

### Mediciones

El 12/12/2026, en una computadora con chip NVIDIA GB10 y navegador Chromium:

| Medición | Resultado |
|---|---|
| 100 mil piezas en 3D | 60 cuadros por segundo |
| Un paso del motor con 100 mil piezas | 3,2 ms |
| Cambiar de 3D → 2D → 3D con el motor en pausa | la misma huella digital |

### Archivos

| Archivo | Qué es |
|---|---|
| `kit/motor.js` | contiene las reglas y las cuentas sin depender de la pantalla |
| `kit/visual.js` | contiene el mapa 2D y el visual 3D, que solo leen el estado del motor |
| `kit/index.html` | el panel de prueba |
| `kit/teste.js` | las 7 comprobaciones |
| `kit/exemplo.csv` | planilla de ejemplo con 12 pedidos |
| `kit/PEDIDOS.md` | los tres pedidos para pegar en la IA |
| `PLAYBOOK.md` | los pasos desde una carpeta vacía hasta tener el panel funcionando |
| `guia/` | la página de la guía en PT, EN y ES |

## El proceso, de principio a fin

Quién lo hace: 🧠 tú en una sesión con la IA · ⚙️ script · 🤖 `claude -p` (no se usa en este kit).

| # | Paso | Comando | Quién |
|---|---|---|---|
| 1 | Ver cómo funciona la idea | abrir https://inematds.github.io/motor-primeiro/kit/ | 🧠 |
| 2 | Descargar el kit | `git clone https://github.com/inematds/motor-primeiro.git` | ⚙️ |
| 3 | Comprobar el motor | `node kit/teste.js` | ⚙️ |
| 4 | Pedir tu motor con tus propias reglas | pedido 1 de `kit/PEDIDOS.md` | 🧠 |
| 5 | Pedir el visual sin tocar el motor | pedido 2 de `kit/PEDIDOS.md` | 🧠 |
| 6 | (opcional) Mejorar el visual con un plazo | pedido 3 de `kit/PEDIDOS.md` | 🧠 |
| 7 | (mantenimiento) Publicar el cambio | `git push` → GitHub Pages publica `guia/` y `kit/` | ⚙️ |

**INEMA.CLUB** · https://inema.club

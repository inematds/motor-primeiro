# PLAYBOOK: Primero el motor, de la carpeta vacía al panel de prueba

Guía (qué es y por qué importa): https://inematds.github.io/motor-primeiro/guia/es/ · Kit listo: https://github.com/inematds/motor-primeiro

## 1. Lo que vas a construir

Un panel que muestra hasta 100 mil pedidos en el navegador, en un mapa 2D y en 3D. Las cuentas están en un archivo separado que ya se probó. La pantalla solo lee ese archivo. Así, la IA puede rehacer el visual sin alterar los números.

```text
planilla CSV ──> motor.js (reglas y cuentas) ──> teste.js comprueba cada regla
                     │ estado, solo lectura
                     ├──> visual2d (mapa)
                     └──> visual3d (3D)  ──> index.html (botones y totales)
```

## 2. Antes de empezar

- Node.js 18 o una versión posterior para la prueba. Un navegador actualizado para la pantalla.
- El 3D usa WebGL2, la parte del navegador que dibuja en 3D.
- Claude Code o Codex, si quieres que la IA escriba el código. Usa el plan que ya tienes. Copiar los archivos listos para usar no cuesta nada.
- Probado en Linux con Chromium el 12/12/2026.

## 3. El árbol final

```text
meu-painel/
├── motor.js      # reglas y cuentas, sin mencionar la pantalla, el color ni el 3D
├── teste.js      # 7 comprobaciones del motor
├── exemplo.csv   # 12 pedidos para probar
├── visual.js     # mapa 2D y visual 3D, ambos solo leen el motor
└── index.html    # el panel: botones, totales y planilla
```

## 4. Pasos

Quién lo hace: 🧠 tú · ⚙️ script · 🤖 Claude Code o Codex.

En cada paso puedes pegar el pedido en la IA o copiar el archivo listo para usar. Con la IA, el código será distinto al nuestro. El resultado de la verificación debe coincidir.

### Paso 1: crear la carpeta (🧠)

```bash
mkdir -p ~/projetos/meu-painel
cd ~/projetos/meu-painel
```

Verificación: `pwd` → la ruta termina en `meu-painel`.

### Paso 2: el motor y la prueba (🤖 o copia)

Pedido para la IA. Cambia lo que está entre corchetes:

```text
Crea solo el motor de [una cola de pedidos de mi tienda] en un archivo motor.js, sin dependencias. El motor lee la columna status de mi planilla en CSV y avisa el número de cada fila que no reconoce. Reglas: [estados feito (hecho), andando (en curso) y atrasado (atrasado); ningún pedido desaparece; misma entrada, mismo resultado]. El motor no puede mencionar pantalla, canvas, color ni 3D. Crea un exemplo.csv con 12 filas inventadas y una prueba que se ejecute con `node teste.js` y compruebe cada regla. No hagas una interfaz. Detente cuando pasen las pruebas y muéstrame la salida.
```

O copia los archivos del kit:

```bash
BASE=https://raw.githubusercontent.com/inematds/motor-primeiro/main/kit
curl -fsSLO "$BASE/motor.js"
curl -fsSLO "$BASE/teste.js"
curl -fsSLO "$BASE/exemplo.csv"
```

La regla que impide que un pedido desaparezca sin aviso está en `motor.js`:

```js
const g = GRUPOS.indexOf((campos(l, sep)[col] || '').trim().toLowerCase());
if (g < 0) recusadas.push(i + 2); else itens.push(g);
```

Verificación:

```bash
node teste.js
```

Salida esperada: si copiaste los archivos, verás siete líneas que empiezan con `ok` y una línea `info` con el tiempo que tardó el motor en tu equipo. Si usaste la IA, verás un aviso de éxito por cada regla que pediste.

### Paso 3: el visual, sin tocar el motor (🤖 o copia)

En ambos casos, guarda primero una copia del motor y la huella digital del archivo:

```bash
cp motor.js motor.copia.js
sha256sum motor.js > motor.sha256
```

En Mac, usa `shasum -a 256` en lugar de `sha256sum`, tanto aquí como en la verificación.

Pedido para la IA:

```text
El motor en motor.js está listo y probado. No cambies ese archivo. Crea un visual 3D en el navegador que solo lea el estado del motor. Haz también un mapa 2D sencillo del mismo estado. Agrega un botón para cambiar de vista y otro para abrir mi planilla. Lee la planilla solo en el navegador. Muestra los totales en la pantalla. Dibuja todas las piezas con una sola llamada a la tarjeta gráfica. Para demostrar que cambiar el visual no modifica el motor, compara el estado antes y después del cambio. Vuelve a ejecutar las pruebas del motor y muéstrame el resultado con 1 mil, 10 mil y 100 mil piezas.
```

O copia los archivos del kit:

```bash
BASE=https://raw.githubusercontent.com/inematds/motor-primeiro/main/kit
curl -fsSLO "$BASE/visual.js"
curl -fsSLO "$BASE/index.html"
```

Verificación, parte 1, en la terminal:

```bash
sha256sum -c motor.sha256
node teste.js
```

Salida esperada: `motor.js: OK`. Si tu sistema está en portugués, puede mostrar `motor.js: SUCESSO` (éxito). La prueba debe pasar de nuevo, como en el paso 2.

### Paso 4: abrir y comprobar el cambio (🧠)

Abre `index.html` en el navegador. Haz clic en **Pausar** (Pausar), luego en **Mapa 2D** (Mapa 2D) y en **Visual 3D** (Visual 3D).

Verificación: los totales no cambian. Si usaste la IA, los botones pueden tener otros nombres. En ese caso, usa la prueba que te mostró al responder al segundo pedido. Para hacer la prueba completa con los archivos del kit, pausa el panel de prueba, abre la consola del navegador (F12) y pega:

```js
const antes = Motor.digital(m); ver('2'); ver('3'); antes === Motor.digital(m)
```

Salida esperada: `true` (verdadero).

### Paso 5: usar tu planilla (🧠)

Haz clic en **Abrir minha planilha** (Abrir mi planilla) y elige `exemplo.csv`.

Verificación: si copiaste los archivos, aparece «12 linhas lidas» (12 filas leídas), con 7 en estado feito (hecho), 3 en estado andando (en curso) y 2 en estado atrasado (atrasado). Si usaste la IA, el total debe coincidir con el número de filas del `exemplo.csv` que creó. Luego abre tu propia planilla, con una columna `status`.

### Paso 6: dedicar más tiempo a mejorar el visual, con un límite (🤖, opcional)

Pedido para la IA:

```text
Dedica hasta [2 horas] a mejorar solo el visual. En cada ronda, ábrelo en el navegador, toma una captura, señala el peor defecto, corrige un defecto a la vez y compara el resultado con la versión anterior. Si empeoró, vuelve a la versión anterior. Las pruebas del motor deben pasar en cada ronda. Anota en diario.md qué cambió en cada ronda, cuántos cuadros por segundo obtuviste y qué empeoró. Detente cuando se cumpla el plazo o después de tres rondas sin mejoras. No publiques nada.
```

Verificación: `sha256sum -c motor.sha256` y `node teste.js` → el motor sigue igual y la prueba pasa. `diario.md` tiene una entrada por ronda.

## 5. Programación y monitoreo

El kit no tiene tareas programadas ni servicios activos. El panel funciona solo mientras la página está abierta. En el paso 6, usa el plazo del pedido y el archivo `diario.md` para llevar el control. Si quieres parar antes, interrumpe la sesión de la IA.

## 6. Si algo sale mal

| Qué aparece | Qué hacer |
|---|---|
| "Este navegador não tem WebGL2" (Este navegador no tiene WebGL2) | Usa el mapa 2D o abre el panel en otro navegador con la aceleración de video activada. |
| "Falta a coluna "status"" (Falta la columna "status") | El encabezado de la planilla debe tener una columna con ese nombre exacto. |
| "Fora por status desconhecido: linhas…" (Filas excluidas por estado desconocido…) | Corrige esas filas usando `feito` (hecho), `andando` (en curso) o `atrasado` (atrasado). |
| El movimiento se traba | Elige 1000 piezas o usa el mapa 2D. |
| La IA cambió `motor.js` en el paso 3 | Restaura el archivo con `cp motor.copia.js motor.js` y repite el pedido 2. Cita la regla. |

## 7. Próximos pasos

- Cambia los estados: modifica `GRUPOS` en el motor, ajusta la prueba y solo después cambia los colores y las etiquetas del visual.
- Cambia el tema: solicitudes de soporte, entregas o vacantes. El pedido 1 cambia. El 2 y el 3 siguen iguales.
- Muestra qué punto corresponde a cada pedido. Esa es una regla nueva. Empieza por el motor y por una prueba.

Los archivos, los comandos y las verificaciones de los pasos 1 a 5 se probaron en una carpeta vacía el 12/12/2026, siguiendo la opción de copiar. El resultado de los pedidos a la IA puede variar.

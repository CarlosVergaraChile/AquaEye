# AquaEye · Reunión con operaciones y finanzas

Descarga [AquaEye.html](pmoa/evidence/issue-134/AquaEye.html) y ábrelo en un navegador moderno que permita archivos locales. Es una demostración sintética y se ejecuta sin conexión. Usa únicamente datos ficticios.

1. Compara dos intervenciones a doce meses. En el supuesto central, alimentación aporta USD 9.000 netos y servicio externo USD 5.000. Ambas alternativas pueden generar pérdidas en el escenario conservador.
2. Pulsa **Probar sobrecosto de A del 50 %**. El costo base sube de USD 16.000 a USD 24.000. B ahora aventaja a A en USD 4.000. Con un sobrecosto del 25 % se igualarían. Restablece el ejemplo y escribe 20000 en el costo base de A para verificar el empate.
3. Descarga la ficha TXT para el comité. Acuerda qué cotización y qué medición independiente se necesitarían antes de evaluar un piloto. Ningún rango representa una probabilidad ni acredita ahorro real.

## Reproducción

El código conserva el modelo, el lector CSV y las pruebas del PR #3 (db1bc51). La página inicial y el despliegue quedan intactos. Desde la raíz usa Python 3, Node 24 y Playwright para Node con Chromium.

```sh
python3 offline.py
cmp AquaEye.html pmoa/evidence/issue-134/AquaEye.html
node --test tests/*.test.mjs
# Si se usa Chromium del sistema
export CHROMIUM=/usr/bin/chromium
node tests/offline.mjs
python3 -m http.server 8128 --bind 127.0.0.1
# En otra terminal con la misma configuración
node tests/browser-smoke.mjs
```

La prueba sin red carga el HTML en memoria porque el Chromium administrado bloquea las URL file://. Si el equipo también las bloquea, usa el servidor local indicado y visita http://127.0.0.1:8128/decision-desk/ .

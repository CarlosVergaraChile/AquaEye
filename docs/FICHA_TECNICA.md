# Ficha Técnica Comercial — AquaEye Executive Center (Versión Demostrable Cerrada)

**Producto:** AquaEye Executive Center · Cockpit de decisión operacional para salmonicultura  
**Repositorio y línea:** `CarlosVergaraChile/AquaEye` — Rama aditiva `gemini/aquaeye-commercial-pack` sobre PR `#4` (`coipo/134-aquaeye @ 51052ea`)  
**Estado:** Demo autónoma y validadores deterministas verificados (`14/14` tests)

---

## 1. Capacidades Verificadas
- **Motor de decisión económica (`decision-desk.test.mjs`):** evalúa rangos económicos deterministas consistentes (conservador / central / optimista) sin Monte Carlo inventado, rechaza rangos invertidos, negativos o mezcla de monedas (`NOK`/`USD`) u horizontes, y nunca atribuye causalidad a registros históricos observados.
- **Importación CSV validada (`import-csv.test.mjs`):** acepta comillas y separador `;`, rechaza fórmulas (prevención de CSV injection), importes ambiguos, mezcla de monedas y archivos malformados sin alterar entradas válidas.
- **Uso autónomo offline (`decision-desk/index.html` y artefacto autocontenido `pmoa/evidence/issue-134/AquaEye.html`):** sin backend ni dependencias externas, con exportación CSV verificada.

## 2. Naturaleza de Datos y Límites Explícitos
- **Escenarios ficticios deterministas:** Todos los valores de FCR, mortalidad, rendimiento, precio, biomasa y rangos EBITDA incluidos en la demo son **escenarios ficticios deterministas** para demostración ejecutiva; **no constituyen evidencia comercial real ni proyecciones probabilísticas calibradas**.
- **Fuentes públicas sectoriales catalogadas (pendientes de descarga/licencia/SHA-256 antes de incorporar datos reales):**
  - Sernapesca · Anuario Estadístico de Acuicultura (`https://www.sernapesca.cl/` — nivel especie/región; no estima FCR por centro).
  - FAO FishStat · Producción Acuícola (`https://www.fao.org/fishery/en/collection/aquaculture` — contraste nacional; no deduce margen ni precio contractual).
- **Calibración requerida para piloto:** FCR, mortalidad, peso de cosecha, estructura de costos y precio por centro reales provistos bajo acuerdo de confidencialidad con el cliente, sin mezcla de datos entre compañías.

## 3. Evidencia Verificada (`pmoa/evidence/aquaeye-commercial/`)
- `node --test tests/decision-desk.test.mjs tests/import-csv.test.mjs` (`14/14` pass)
- Capturas raster headless (`1440px` y `390px`) de `pmoa/evidence/issue-134/AquaEye.html` vía HTTP local `127.0.0.1` + verificación sin consola de errores + `SHA256SUMS.txt`.

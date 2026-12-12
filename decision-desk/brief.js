import {compareDecisions} from "./model.js";

// Show the same validated scenarios as the detailed decision sheet.
export function brief(inputs) {
  const summary = compareDecisions(inputs);
  const [a,b] = summary.decisions;
  const gap = a.net.base - b.net.base;
  const format = value => new Intl.NumberFormat("es-CL", {
    maximumFractionDigits: 2, style: "currency", currency: summary.currency,
    currencyDisplay: "code"
  }).format(value);
  const headline = gap === 0 ? "Las dos alternativas empatan en el escenario base"
    : (gap > 0 ? "A" : "B") + " supera a " + (gap > 0 ? "B" : "A") +
      " en " + format(Math.abs(gap)) + " en el escenario base";
  const values = summary.decisions.flatMap(d => Object.values(d.net));
  const min = Math.min(0,...values), max = Math.max(0,...values);
  const position = n => 100 * (n-min) / (max-min || 1);
  const chart = document.querySelector("#chart");
  chart.replaceChildren();
  for (const [i,d] of summary.decisions.entries()) {
    const label = document.createElement("strong");
    label.textContent = (i ? "B · " : "A · ") + d.name;
    const line = document.createElement("div");
    line.className = "scale";
    line.setAttribute("aria-hidden","true");
    line.style.setProperty("--zero",position(0)+"%");
    line.style.setProperty("--start",position(d.net.conservative)+"%");
    line.style.setProperty("--end",position(d.net.optimistic)+"%");
    line.style.setProperty("--base",position(d.net.base)+"%");
    const range = document.createElement("p");
    range.textContent = "Conservador " + format(d.net.conservative) +
      "  ·  Base " + format(d.net.base) + "  ·  Optimista " + format(d.net.optimistic);
    chart.append(label,line,range);
  }
  document.querySelector("#headline").textContent = headline;
  document.querySelector("#risk").textContent = (min < 0
    ? "Hay escenarios con pérdidas. ¿Qué evidencia respalda el beneficio mínimo?"
    : "¿Qué costos podrían faltar en el presupuesto?") + " Horizonte de análisis · " + summary.horizon;
}

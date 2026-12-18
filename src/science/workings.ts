import { fmt } from "./core";
// Keep the educational steps alongside the computational model, never evaluate strings.
export function steps(id: string, v: number[]) {
  const [a, b, c, d, e] = v.map((n) => fmt(n, 5));
  switch (id) {
    case "gc":
    case "ve":
      return (
        a +
        " × " +
        b +
        " = " +
        fmt(v[0] * v[1]) +
        " mL/min. Divide por 1000 para obtener L/min."
      );
    case "fe":
      return (
        "(" +
        a +
        " − " +
        b +
        ") / " +
        a +
        " × 100. Primero resta los volúmenes para obtener " +
        fmt(v[0] - v[1]) +
        " mL expulsados."
      );
    case "va":
      return (
        "(" +
        a +
        " − " +
        c +
        ") × " +
        b +
        " / 1000. Cada respiración renueva " +
        fmt(v[0] - v[2]) +
        " mL útiles."
      );
    case "r":
      return (
        "8 × " +
        b +
        " × " +
        c +
        " × 10⁴ / (π × " +
        a +
        "⁴ × 60 × 133,322). Eleva el radio a la cuarta antes de dividir."
      );
    case "clear":
      return (
        a +
        " × " +
        b +
        " / " +
        c +
        ". Se cancelan las unidades de concentración."
      );
    case "nernst":
      return (
        "1000 × 8,31446 × (" +
        c +
        " + 273,15) / 96485,33 × ln(" +
        a +
        " / " +
        b +
        "). Usa el logaritmo natural."
      );
    case "ghk":
      return (
        "Con T = " +
        e +
        " + 273,15 K, multiplica 1000 RT/F por ln[(" +
        a +
        " + " +
        c +
        " × 145 + " +
        d +
        " × 10) / (" +
        b +
        " + " +
        c +
        " × 12 + " +
        d +
        " × 120)]."
      );
    case "osm":
      return (
        "2 × " +
        a +
        " + " +
        b +
        " + " +
        c +
        ". Cuenta primero el sodio y sus contraiones."
      );
    case "ph":
      return (
        "6,1 + log₁₀(" +
        b +
        " / (0,03 × " +
        a +
        ")). El CO₂ disuelto equivale a " +
        fmt(0.03 * v[0]) +
        " mmol/L."
      );
    case "cao":
      return (
        "1,34 × " +
        a +
        " × " +
        b +
        " / 100 + 0,003 × " +
        c +
        ". Suma " +
        fmt((1.34 * v[0] * v[1]) / 100, 4) +
        " mL/dL ligados y " +
        fmt(0.003 * v[2], 4) +
        " mL/dL disueltos."
      );
    case "pv":
      return "Rampa r(a,b) = (1 − cos(π × limitar((fase − a)/(b − a), 0, 1))) / 2. Usa a = r(0, 0,08), e = r(0,08, 0,42) y b = r(0,42, 0,53).";
    case "ecg":
      return "P, Q, R, S, T · (A, μ, w) = (0.12, .18, .035), (−.15, .36, .012), (1, .39, .014), (−.26, .42, .013), (.28, .68, .065). Multiplica la suma por la escala.";
    default:
      return "";
  }
}
export const help: Record<string, string> = {
  nernst: "R = 8,31446, F = 96485,33, T = °C + 273,15.",
  ghk: "Na exterior/interior = 145/12, Cl = 120/10 mmol/L. R = 8,31446, F = 96485,33, T = °C + 273,15.",
  active: "R = 8,31446, F = 96485,33, T = °C + 273,15.",
  pv: steps("pv", []),
  ecg: steps("ecg", []),
};

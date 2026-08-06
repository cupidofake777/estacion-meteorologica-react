// Usamos /api para que Vite lo atrape, seguido de la ruta real de OpenAQ
const API_URL = "/api/v3";

export async function obtenerEstaciones() {
  const bbox =
    "-83.80713775878478,-5.145582243618086,-74.34376817756562,1.776830555686696";

  const apiKey = "521455a6d7af9a3c1660d0146504b49c7a5160d5d43d4fc41169a62145ce3153";

  const respuesta = await fetch(
    `${API_URL}/locations?bbox=${bbox}&limit=100&page=1`,
    {
      headers: {
        "X-API-Key": apiKey,
        "Content-Type": "application/json"
      }
    }
  );

  if (!respuesta.ok) {
    const detalle = await respuesta.text();
    throw new Error(`OpenAQ respondió ${respuesta.status}: ${detalle}`);
  }

  const datos = await respuesta.json();
  return datos.results ?? [];
}
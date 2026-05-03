export function cenaCumple() {
  const totalCena = 120;
  const bebidas = 18;
  const amigos = 6;

  const costeParaRepartir = totalCena - bebidas;
  const pagoPorPersona = costeParaRepartir / amigos;

  console.log(`Cada amigo debe pagar: ${pagoPorPersona} €`);
}
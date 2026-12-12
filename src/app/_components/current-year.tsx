import { cacheLife } from "next/cache";

// Ano atual sempre certo: o valor fica em cache e é renovado todo dia, então vira sozinho em 1º de janeiro.
// (Ler a data direto na página quebraria a pré-renderização com cacheComponents.)
export async function CurrentYear() {
  "use cache";
  cacheLife("days");

  return <>{new Date().getFullYear()}</>;
}

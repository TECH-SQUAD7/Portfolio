// Browser ES module. Load core.js first, or use a script tag for the global Veora object.
export function createCheckoutLink(input, base = location.origin) {
  if (!globalThis.Veora) throw new Error("Load /core.js before importing the SDK.");
  return globalThis.Veora.createCheckoutLink(input, base);
}
export async function verifySignet({txid,address,amountSats}, base=location.origin) {
  const res = await fetch(new URL("/api/verify",base), {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({txid,address,amountSats})});
  const result=await res.json();
  if (!res.ok) throw new Error(result.error || "Verification failed");
  return result;
}

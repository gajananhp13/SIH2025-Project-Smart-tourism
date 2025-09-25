// Stub blockchain service - replace with real web3/ethers or Fabric SDK
export async function registerDigitalId(payload: { userId: string; kycHash: string; expiresAt: string }) {
  // simulate on-chain tx id
  return { txId: '0x' + Math.random().toString(16).slice(2) };
}

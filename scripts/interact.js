// Runs 3 write transactions on the deployed contract (project requirement).
// Usage: CONTRACT_ADDRESS=0x... npx hardhat run scripts/interact.js --network sepolia
const hre = require("hardhat");

async function main() {
  const address = process.env.CONTRACT_ADDRESS;
  if (!address) throw new Error("Set CONTRACT_ADDRESS first");

  const [signer] = await hre.ethers.getSigners();
  const registry = await hre.ethers.getContractAt("CredentialRegistry", address, signer);

  // Write 1: authorize the deployer as issuer
  let tx = await registry.authorizeIssuer(signer.address);
  await tx.wait();
  console.log("authorizeIssuer tx:", tx.hash);

  // Write 2: register a first credential (hash only, no personal data)
  tx = await registry.registerCredential(hre.ethers.id("Demo credential 1"));
  await tx.wait();
  console.log("registerCredential #1 tx:", tx.hash);

  // Write 3: register a second credential
  tx = await registry.registerCredential(hre.ethers.id("Demo credential 2"));
  await tx.wait();
  console.log("registerCredential #2 tx:", tx.hash);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

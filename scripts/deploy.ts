import { ethers } from "hardhat";

async function main() {
  // Get the first test account
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with:", deployer.address);

  // Deploy the FHECounter contract
  const FHECounter = await ethers.getContractFactory("FHECounter");
  const fheCounter = await FHECounter.deploy();
  await fheCounter.waitForDeployment();

  console.log("FHECounter deployed to:", await fheCounter.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

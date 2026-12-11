# Academic Credentials Registry (CYB433 – Group <N>)

Blockchain-based system to issue, verify and revoke university credentials
while keeping student data private (only hashes are stored on-chain).

## Team
| Name | Student ID | Role |
|------|-----------|------|
|      |           |      |

## Deployment
- Network: Sepolia
- Contract address: `<ADDRESS>`
- Etherscan (verified): `<LINK>`

## How to run
```
npm install
npm test
npm run coverage
REPORT_GAS=true npx hardhat test
slither .
```

## Deploy
```
cp .env.example .env   # fill in your own values, never commit .env
npx hardhat run scripts/deploy.js --network sepolia
npx hardhat verify --network sepolia <ADDRESS>
CONTRACT_ADDRESS=<ADDRESS> npx hardhat run scripts/interact.js --network sepolia
```

## Folders
- `contracts/` – Solidity code
- `test/` – Hardhat tests
- `audit/` – Slither initial and final reports
- `gas/` – Gas reports before and after optimization

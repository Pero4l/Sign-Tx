const {Alchemy, Network, Wallet, Utils} = require("alchemy-sdk");
require("dotenv").config();

const settings = {
  apiKey: process.env.TEST_ALCHEMY_KEY,
  network: Network.ETH_SEPOLIA,
};

const alchemy = new Alchemy(settings);

let wallet = new Wallet(process.env.TEST_PRIVATE_KEY, alchemy);

async function main() {
  const nonce = await alchemy.core.getTransactionCount(
    wallet.address,
    "latest"
  );

  let tx = {
    to: "0x3EADDB63053eeD95590404E70fcf9b6014C0e671",
    value: Utils.parseEther("0.001"),
    gasLimit: 21000,
    nonce: nonce,
    maxPriorityFeePerGas: Utils.parseUnits("5", "gwei"),
    maxFeePerGas: Utils.parseUnits("20", "gwei"),
    gasLimit: 21000,
    type: 2,
    chainId: 11155111,
  };

  let rawTx = await wallet.signTransaction(tx);
  console.log("Raw Transaction:", rawTx);
  console.log("++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++");
  

  let txDetails = await alchemy.core.sendTransaction(rawTx);
  console.log(`https://sepolia.etherscan.io/tx/${txDetails.hash}`);
}

main()
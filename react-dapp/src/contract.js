import web3 from "./web3";
import HelloWorld from "./contracts/HelloWorld.json";

const networkId = "5777"; // Ganache
const contractAddress = HelloWorld.networks[networkId].address;

const contract = new web3.eth.Contract(
  HelloWorld.abi,
  contractAddress
);

export default contract;

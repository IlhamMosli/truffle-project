import { useEffect, useState } from "react";
import web3 from "./web3";
import contract from "./contract";

function App() {
  const [account, setAccount] = useState("");
  const [name, setName] = useState("");
  const [input, setInput] = useState("");

  useEffect(() => {
    const loadBlockchain = async () => {
      const accounts = await web3.eth.getAccounts();
      setAccount(accounts[0]);

      const currentName = await contract.methods.yourName().call();
      setName(currentName);
    };
    loadBlockchain();
  }, []);

  const setNewName = async () => {
    await contract.methods.setName(input).send({
      from: account,
    });

    const updatedName = await contract.methods.yourName().call();
    setName(updatedName);
    setInput("");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Hello {name}</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Your name"
      />

      <br /><br />

      <button onClick={setNewName}>Set Name</button>
    </div>
  );
}

export default App;

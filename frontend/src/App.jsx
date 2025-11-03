import React, { useEffect, useState } from "react";
import {
  useAccount,
  useConnect,
  useDisconnect,
  useSigner,
  useProvider,
} from "wagmi";
import { ethers } from "ethers";
import abi from "./abi/counterAbi.json";

export default function App() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const { data: signer } = useSigner();
  const provider = useProvider();

  const [contractAddr, setContractAddr] = useState("");
  const [contract, setContract] = useState(null);
  const [number, setNumber] = useState(null);
  const [txPending, setTxPending] = useState(false);
  const [newNumber, setNewNumber] = useState("");

  useEffect(() => {
    if (ethers.isAddress(contractAddr)) {
      // if signer available, use signer, else provider
      const inst = new ethers.Contract(contractAddr, abi, signer ?? provider);
      setContract(inst);
    } else {
      setContract(null);
    }
  }, [contractAddr, signer, provider]);

  async function readNumber() {
    if (!contract) return alert("Set a valid contract address");
    try {
      const n = await contract.number();
      setNumber(n.toString());
    } catch (err) {
      console.error(err);
      alert("Failed to read number");
    }
  }

  async function doIncrement() {
    if (!contract || !signer)
      return alert("Connect a wallet and set contract address");
    setTxPending(true);
    try {
      const tx = await contract.connect(signer).increment();
      await tx.wait();
      await readNumber();
    } catch (err) {
      console.error(err);
      alert("Transaction failed");
    } finally {
      setTxPending(false);
    }
  }

  async function doSetNumber() {
    if (!contract || !signer)
      return alert("Connect a wallet and set contract address");
    if (newNumber === "") return alert("Enter a number");
    setTxPending(true);
    try {
      const tx = await contract
        .connect(signer)
        .setNumber(ethers.BigInt(newNumber));
      await tx.wait();
      await readNumber();
    } catch (err) {
      console.error(err);
      alert("Transaction failed");
    } finally {
      setTxPending(false);
    }
  }

  return (
    <div style={{ fontFamily: "Arial, Helvetica, sans-serif", padding: 20 }}>
      <h1>Base Counter (WalletConnect + Wagmi)</h1>

      <section style={{ marginBottom: 12 }}>
        <div>
          {isConnected ? (
            <>
              <span>Connected: {address}</span>
              <button onClick={() => disconnect()} style={{ marginLeft: 8 }}>
                Disconnect
              </button>
            </>
          ) : (
            <div>
              <strong>Connect Wallet</strong>
              <div style={{ marginTop: 8 }}>
                {connectors.map((connector) => (
                  <button
                    key={connector.id}
                    onClick={() => connect({ connector })}
                    style={{ marginRight: 8 }}
                  >
                    {connector.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section style={{ marginBottom: 12 }}>
        <label>Contract address: </label>
        <input
          value={contractAddr}
          onChange={(e) => setContractAddr(e.target.value)}
          placeholder="0x..."
          style={{ width: 420 }}
        />
        <button onClick={readNumber} style={{ marginLeft: 8 }}>
          Read number
        </button>
      </section>

      <div style={{ marginBottom: 12 }}>
        <strong>Number:</strong> {number ?? "—"}
      </div>

      <div style={{ marginBottom: 8 }}>
        <button onClick={doIncrement} disabled={txPending || !isConnected}>
          Increment
        </button>
        <span style={{ marginLeft: 8 }}>
          {txPending ? "Tx pending..." : ""}
        </span>
      </div>

      <div>
        <input
          placeholder="setNumber value"
          value={newNumber}
          onChange={(e) => setNewNumber(e.target.value)}
        />
        <button
          onClick={doSetNumber}
          disabled={txPending || !isConnected}
          style={{ marginLeft: 8 }}
        >
          Set Number
        </button>
      </div>

      <footer style={{ marginTop: 20, color: "#666" }}>
        Notes:
        <ul>
          <li>
            WalletConnect requires a Project ID (WalletConnect v2). Set it in{" "}
            <code>VITE_WALLETCONNECT_PROJECT_ID</code> in a `.env` file at the
            frontend root.
          </li>
          <li>
            This app shows wagmi connectors (MetaMask and WalletConnect). You
            can also integrate <code>@reown/appkit</code> by wrapping the Wagmi
            client with their adapter; see the README for where to plug it in.
          </li>
        </ul>
      </footer>
    </div>
  );
}

# Base Counter - Frontend

This is a minimal React + Vite frontend that connects to the `Counter` contract using wagmi and WalletConnect. It also includes the `@reown/appkit` and `@reown/appkit-adapter-wagmi` packages in package.json so you can optionally wire them into the app.

Quick start

1. cd into the frontend folder

```bash
cd /Users/mac/Desktop/farm/frontend
npm install
```

2. Create a `.env` file in the frontend root with WalletConnect project id (if you want to use WalletConnect v2):

```text
VITE_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
```

3. Run dev server

```bash
npm run dev
```

Open http://localhost:5173

Usage

- Enter your deployed Counter contract address (the app includes a minimal ABI in `src/abi/counterAbi.json`).
- Connect using MetaMask or WalletConnect (connector buttons will appear).
- Click `Read number` to fetch the current value.
- Use `Increment` or `Set Number` (requires wallet connection) to make state-changing calls.

Notes about integrating @reown/appkit

- If you want to use `@reown/appkit` and `@reown/appkit-adapter-wagmi`, you can wrap the Wagmi client with their adapter/provider. For example (pseudo):

```js
import { AppKitProvider } from "@reown/appkit";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";

// create adapter
const adapter = new WagmiAdapter({ client });

root.render(
  <WagmiConfig client={client}>
    <AppKitProvider adapter={adapter}>
      <App />
    </AppKitProvider>
  </WagmiConfig>
);
```

Check the official `@reown/appkit` docs for exact APIs and options; the adapter will let the AppKit UI/components manage connections and sessions while still using the wagmi client underneath.

If you want, I can:

- Install dependencies and start the dev server here.
- Replace the minimal ABI with the artifact at `my-project/out/Counter.sol/Counter.json` so the frontend uses the exact compiled ABI.
- Add TypeScript, prettier, or simple styling.

Optional: installing AppKit from a Git repository

The `@reown` packages were not available on the npm registry when this project was created. If you have a GitHub repository (or a tarball) for AppKit and the wagmi adapter, you can install them directly. Example (replace the URLs with the actual repo paths):

```bash
# install AppKit and the wagmi adapter from GitHub (example URLs — replace with the real ones)
npm install git+https://github.com/<org-or-user>/appkit.git
npm install git+https://github.com/<org-or-user>/appkit-adapter-wagmi.git
```

Then enable AppKit at runtime by creating a `.env` file at the frontend root and adding:

```text
VITE_USE_APPKIT=true
VITE_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
```

The app will attempt to dynamically import AppKit when `VITE_USE_APPKIT=true`. If the packages are not installed or fail to load, the frontend will fall back to the default Wagmi-only UI so you can still use MetaMask/WalletConnect.

If you prefer, provide the exact GitHub URLs for the `@reown` packages and I can add them to `package.json` and run `npm install` here.

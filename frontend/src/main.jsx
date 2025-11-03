import React from 'react'
import ReactDOM from 'react-dom/client'
import { createConfig, WagmiConfig } from 'wagmi'
import { mainnet } from 'wagmi/chains'
import { createPublicClient, http } from 'viem'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AppKitProvider } from '@reown/appkit'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import App from './App'
import './index.css'

// Create wagmi config
const config = createConfig({
  autoConnect: true,
  publicClient: createPublicClient({
    chain: mainnet,
    transport: http()
  }),
})

// Create a client for react-query
const queryClient = new QueryClient()

// Create AppKit adapter
const adapter = new WagmiAdapter({ config })

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WagmiConfig config={config}>
      <QueryClientProvider client={queryClient}>
        <AppKitProvider adapter={adapter}>
          <App />
        </AppKitProvider>
      </QueryClientProvider>
    </WagmiConfig>
  </React.StrictMode>
)
  const useAppKit = import.meta.env.VITE_USE_APPKIT === 'true'

  if (useAppKit) {
    try {
      // Prevent Vite from pre-resolving these optional packages during dev
      // by building the module specifiers at runtime and using @vite-ignore.
      // This ensures Vite's import-analysis cannot statically resolve them
      // when the packages are not installed.
      const appkitModule = '@reown' + '/appkit'
      const adapterModule = '@reown' + '/appkit-adapter-wagmi'
      const { AppKitProvider } = await import(/* @vite-ignore */ appkitModule)
      const { WagmiAdapter } = await import(/* @vite-ignore */ adapterModule)

      // create an adapter instance from the existing wagmi client
      const adapter = new WagmiAdapter({ client })

      root.render(
        <WagmiConfig client={client}>
          <AppKitProvider adapter={adapter}>
            <App />
          </AppKitProvider>
        </WagmiConfig>
      )
      return
    } catch (err) {
      // If dynamic import fails, log and fall back to plain Wagmi UI
      // This keeps the dev experience smooth when AppKit isn't installed.
      // eslint-disable-next-line no-console
      console.warn('AppKit integration is enabled but packages are not installed or failed to load:', err)
    }
  }

  // default rendering without AppKit
  root.render(
    <WagmiConfig client={client}>
      <App />
    </WagmiConfig>
  )
}

init()

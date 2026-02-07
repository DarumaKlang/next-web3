'use client';

import { WagmiProvider, createConfig, http } from 'wagmi';
import { mainnet, sepolia } from 'wagmi/chains';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConnectKitProvider, getDefaultConfig } from 'connectkit';
import { ReactNode, useState } from 'react';

// สร้าง Config สำหรับ Wagmi และ ConnectKit
const config = createConfig(
    getDefaultConfig({
        // รายชื่อ Chains ที่รองรับ (Ethereum Mainnet และ Sepolia Testnet)
        chains: [mainnet, sepolia],
        transports: {
            [mainnet.id]: http(),
            [sepolia.id]: http(),
        },

        // WalletConnect Project ID (ใช้ค่า 'public' เป็นค่าเริ่มต้น)
        walletConnectProjectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'f090d810-7e2e-4081-8b01-34a8dec26c59',

        // รายละเอียดแอปพลิเคชัน
        appName: 'DarumaKlang Web3',
        appDescription: 'Innovating for a Sustainable World',
        appUrl: 'https://darumaklang.io',
        appIcon: 'https://darumaklang.io/logo.png',
    }),
);

export const Web3Provider = ({ children }: { children: ReactNode }) => {
    // สร้าง QueryClient ภายใน component เพื่อป้องกันปัญหากับ Server Side Rendering
    const [queryClient] = useState(() => new QueryClient());

    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                <ConnectKitProvider theme="auto" mode="dark">
                    {children}
                </ConnectKitProvider>
            </QueryClientProvider>
        </WagmiProvider>
    );
};

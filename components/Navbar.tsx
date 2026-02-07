'use client';

import { ConnectKitButton } from 'connectkit';
import Link from 'next/link';
import { motion } from 'framer-motion';

export const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 backdrop-blur-lg bg-slate-950/40 border-b border-white/10"
        >
            <div className="flex items-center gap-2">
                <Link href="/" className="group flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform">
                        <span className="text-white font-bold text-xl">D</span>
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        DarumaKlang
                    </span>
                </Link>
            </div>

            <div className="flex items-center gap-6">
                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
                    <Link href="#" className="hover:text-cyan-400 transition-colors">Innovation</Link>
                    <Link href="#" className="hover:text-cyan-400 transition-colors">Sustainable</Link>
                    <Link href="#" className="hover:text-cyan-400 transition-colors">Docs</Link>
                </div>

                <ConnectKitButton.Custom>
                    {({ isConnected, show, truncatedAddress, ensName }) => {
                        return (
                            <button
                                onClick={show}
                                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105 active:scale-95 transition-all outline-none"
                            >
                                {isConnected ? (ensName ?? truncatedAddress) : "Connect Wallet"}
                            </button>
                        );
                    }}
                </ConnectKitButton.Custom>
            </div>
        </motion.nav>
    );
};

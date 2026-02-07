'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { X, CheckCircle2, Loader2, Zap, ExternalLink, Copy } from 'lucide-react';
import axios from 'axios';

interface LightningModalProps {
    isOpen: boolean;
    onClose: () => void;
    amount: number;
}

export const LightningModal = ({ isOpen, onClose, amount }: LightningModalProps) => {
    const [invoice, setInvoice] = useState<string | null>(null);
    const [paymentHash, setPaymentHash] = useState<string | null>(null);
    const [status, setStatus] = useState<'idle' | 'loading' | 'pending' | 'success' | 'error'>('idle');
    const [copied, setCopied] = useState(false);

    const createInvoice = useCallback(async () => {
        setStatus('loading');
        try {
            const response = await axios.post('/api/lightning/create', {
                amount,
                memo: 'Payment to DarumaKlang'
            });
            setInvoice(response.data.payment_request);
            setPaymentHash(response.data.payment_hash);
            setStatus('pending');
        } catch (error) {
            console.error('Invoice create failed:', error);
            setStatus('error');
        }
    }, [amount]);

    useEffect(() => {
        if (isOpen) {
            createInvoice();
        } else {
            setInvoice(null);
            setPaymentHash(null);
            setStatus('idle');
        }
    }, [isOpen, createInvoice]);

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (status === 'pending' && paymentHash) {
            interval = setInterval(async () => {
                try {
                    const response = await axios.get(`/api/lightning/check/${paymentHash}`);
                    if (response.data.paid) {
                        setStatus('success');
                        clearInterval(interval);
                    }
                } catch (error) {
                    console.error('Check payment failed:', error);
                }
            }, 3000); // Check every 3 seconds
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [status, paymentHash]);

    const copyToClipboard = () => {
        if (invoice) {
            navigator.clipboard.writeText(invoice);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
                />

                {/* Modal Content */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className="relative w-full max-w-md bg-slate-900 border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden"
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white transition-colors"
                    >
                        <X size={20} />
                    </button>

                    <div className="flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6">
                            <Zap className="text-orange-500 fill-orange-500" size={32} />
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-2">
                            Pay with Lightning
                        </h3>
                        <p className="text-slate-400 mb-8">
                            Scan the QR code below or use your preferred wallet
                        </p>

                        <div className="relative p-6 bg-white rounded-3xl mb-8">
                            {status === 'loading' && (
                                <div className="absolute inset-0 flex items-center justify-center bg-white/90 rounded-3xl z-10">
                                    <Loader2 className="animate-spin text-orange-500" size={40} />
                                </div>
                            )}

                            {status === 'success' && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 rounded-3xl z-10">
                                    <CheckCircle2 className="text-emerald-500 mb-2" size={60} />
                                    <span className="text-slate-900 font-bold text-lg">Payment Received!</span>
                                </div>
                            )}

                            {invoice ? (
                                <QRCodeSVG
                                    value={invoice}
                                    size={200}
                                    level="H"
                                    includeMargin={false}
                                    imageSettings={{
                                        src: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
                                        x: undefined,
                                        y: undefined,
                                        height: 40,
                                        width: 40,
                                        excavate: true,
                                    }}
                                />
                            ) : (
                                <div className="w-[200px] h-[200px] bg-slate-100 rounded-lg flex items-center justify-center">
                                    <p className="text-slate-400 text-sm">Generating...</p>
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col w-full gap-3">
                            <a
                                href={`lightning:${invoice}`}
                                className="w-full py-4 bg-orange-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-orange-600 transition-all hover:scale-[1.02] active:scale-95"
                            >
                                Open in Wallet
                                <ExternalLink size={18} />
                            </a>

                            <button
                                onClick={copyToClipboard}
                                className="w-full py-4 bg-slate-800 text-white font-semibold rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-700 transition-colors"
                            >
                                {copied ? "Copied!" : "Copy Invoice"}
                                <Copy size={18} />
                            </button>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/5 w-full">
                            <p className="text-xs text-slate-500 flex items-center justify-center gap-2">
                                Powered by LNBits & DarumaKlang Tech
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

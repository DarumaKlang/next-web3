import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(req: NextRequest) {
    try {
        const { amount, memo } = await req.json();

        const url = `${process.env.LNBITS_URL}/api/v1/payments`;
        const adminKey = process.env.LNBITS_ADMIN_KEY;

        if (!adminKey) {
            return NextResponse.json({ error: 'LNBits Admin Key is not configured' }, { status: 500 });
        }

        const response = await axios.post(
            url,
            {
                out: false,
                amount: amount || 1, // Default to 1 sat if not specified
                memo: memo || 'DarumaKlang Tech Payment',
                unit: 'sat',
            },
            {
                headers: {
                    'X-Api-Key': adminKey,
                    'Content-Type': 'application/json',
                },
            }
        );

        return NextResponse.json(response.data);
    } catch (error: any) {
        console.error('Lightning Invoice Error:', error.response?.data || error.message);
        return NextResponse.json(
            { error: 'Failed to create lightning invoice', details: error.response?.data },
            { status: 500 }
        );
    }
}

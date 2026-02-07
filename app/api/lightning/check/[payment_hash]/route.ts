import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ payment_hash: string }> }
) {
    try {
        const { payment_hash } = await params;
        const url = `${process.env.LNBITS_URL}/api/v1/payments/${payment_hash}`;
        const invoiceKey = process.env.LNBITS_INVOICE_READ_KEY;

        if (!invoiceKey) {
            return NextResponse.json({ error: 'LNBits Invoice Key is not configured' }, { status: 500 });
        }

        const response = await axios.get(url, {
            headers: {
                'X-Api-Key': invoiceKey,
            },
        });

        return NextResponse.json(response.data);
    } catch (error: any) {
        console.error('Check Payment Error:', error.response?.data || error.message);
        return NextResponse.json(
            { error: 'Failed to check payment status', details: error.response?.data },
            { status: 500 }
        );
    }
}

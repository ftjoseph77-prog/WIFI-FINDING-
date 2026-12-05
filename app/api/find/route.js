import { NextResponse } from 'next/server';
import { getWiFiPassword } from '../../wifi';

export async function POST(request) {
  try {
    const body = await request.json();
    const ssid = body.ssid;

    if (!ssid) {
      return NextResponse.json(
        { error: 'SSID is required' },
        { status: 400 }
      );
    }

    const password = getWiFiPassword(ssid);
    return NextResponse.json({ ssid, password });

  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

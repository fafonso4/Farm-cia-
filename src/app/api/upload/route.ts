import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { filename, data } = body;
    if (!filename || !data) return NextResponse.json({ error: 'Missing file data' }, { status: 400 });

    const uploadsDir = path.resolve(process.cwd(), 'public', 'uploads');
    await fs.mkdir(uploadsDir, { recursive: true });

    // data is expected to be a base64 data URL or plain base64
    const base64 = data.startsWith('data:') ? data.split(',')[1] : data;
    const buffer = Buffer.from(base64, 'base64');
    const safeName = `${Date.now()}-${filename.replace(/[^a-zA-Z0-9.\-_]/g, '')}`;
    const outPath = path.join(uploadsDir, safeName);
    await fs.writeFile(outPath, buffer);

    const url = `/uploads/${safeName}`;
    return NextResponse.json({ url });
  } catch (err) {
    console.error('upload error', err);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}

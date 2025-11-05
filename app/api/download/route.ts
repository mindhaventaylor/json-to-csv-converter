import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const filename = searchParams.get('filename');

    if (!filename) {
      return NextResponse.json(
        { success: false, error: 'Filename is required' },
        { status: 400 }
      );
    }

    // Security: prevent path traversal
    const safeFilename = path.basename(filename);
    const filepath = path.join(process.cwd(), 'data', safeFilename);

    if (!fs.existsSync(filepath)) {
      return NextResponse.json(
        { success: false, error: 'File not found' },
        { status: 404 }
      );
    }

    const content = fs.readFileSync(filepath);

    // Clean up file after download
    setTimeout(() => {
      try {
        fs.unlinkSync(filepath);
      } catch (error) {
        console.error('Failed to delete temporary file:', error);
      }
    }, 1000);

    return new NextResponse(content, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="${safeFilename}"`
      }
    });
  } catch (error: any) {
    console.error('Download error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Download failed' },
      { status: 500 }
    );
  }
}

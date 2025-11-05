import { NextRequest, NextResponse } from 'next/server';
import { JSONToCSVConverter, ConversionOptions } from '@/lib/converter';
import fs from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { jsonData, options } = body;

    if (!jsonData) {
      return NextResponse.json(
        { success: false, error: 'JSON data is required' },
        { status: 400 }
      );
    }

    // Create converter with options
    const converter = new JSONToCSVConverter(options as ConversionOptions);
    
    // Convert JSON to CSV
    const result = converter.convert(jsonData);

    if (!result.success) {
      return NextResponse.json(result, { status: 400 });
    }

    // Save to temporary file
    const filename = `conversion_${Date.now()}.csv`;
    const dataDir = path.join(process.cwd(), 'data');
    
    // Ensure data directory exists
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    const filepath = path.join(dataDir, filename);
    fs.writeFileSync(filepath, result.csv || '');

    return NextResponse.json({
      ...result,
      filename
    });
  } catch (error: any) {
    console.error('Conversion error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Conversion failed' },
      { status: 500 }
    );
  }
}

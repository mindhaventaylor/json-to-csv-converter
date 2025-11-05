import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url } = body;

    if (!url) {
      return NextResponse.json(
        { success: false, error: 'URL is required' },
        { status: 400 }
      );
    }

    // Validate URL format
    try {
      new URL(url);
    } catch {
      return NextResponse.json(
        { success: false, error: 'Invalid URL format' },
        { status: 400 }
      );
    }

    // Fetch content from URL
    const response = await fetch(url);
    
    if (!response.ok) {
      return NextResponse.json(
        { success: false, error: `Failed to fetch URL: ${response.statusText}` },
        { status: response.status }
      );
    }

    const content = await response.text();

    // Validate JSON
    try {
      JSON.parse(content);
    } catch (error) {
      return NextResponse.json(
        { success: false, error: 'URL does not contain valid JSON' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      content
    });
  } catch (error: any) {
    console.error('Fetch URL error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch URL' },
      { status: 500 }
    );
  }
}

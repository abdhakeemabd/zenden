import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const data = await request.json();
    
    // Simulate API processing
    console.log('Received contact form submission:', data);
    
    return NextResponse.json({ 
      success: true, 
      message: 'Message received! We will get back to you shortly.' 
    });
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to process request.' 
    }, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({ message: 'KP Consulting API' });
}

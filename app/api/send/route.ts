import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // For now, just log the form submission
    console.log('Form submission received:', body)
    
    // Return success response
    return NextResponse.json(
      { 
        success: true, 
        message: 'Form submitted successfully. We will get back to you soon.' 
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Form submission error:', error)
    
    return NextResponse.json(
      { 
        success: false, 
        message: 'There was an error submitting your form. Please try again.' 
      },
      { status: 500 }
    )
  }
}
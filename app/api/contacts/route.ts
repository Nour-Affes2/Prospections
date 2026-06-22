import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ data: [], message: 'Connect Supabase to use this endpoint' })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  return NextResponse.json({ data: body, message: 'Connect Supabase to persist data' })
}

export async function PATCH(req: NextRequest) {
  const body = await req.json()
  return NextResponse.json({ data: body })
}

export async function DELETE() {
  return NextResponse.json({ success: true })
}

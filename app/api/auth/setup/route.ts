import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { userId, email, businessName } = body

        if (!userId || !email || !businessName) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            )
        }

        // Create business and user in a transaction
        const result = await prisma.$transaction(async (tx) => {
            // Create business
            const business = await tx.business.create({
                data: {
                    name: businessName,
                    contactEmail: email,
                    onboardingStep: 1,
                    isActive: false,
                },
            })

            // Create user linked to business
            const user = await tx.user.create({
                data: {
                    businessId: business.id,
                    email: email,
                    role: 'OWNER',
                    supabaseUserId: userId,
                    permissions: {},
                },
            })

            return { business, user }
        })

        return NextResponse.json({
            success: true,
            businessId: result.business.id,
            userId: result.user.id,
        })
    } catch (error: any) {
        console.error('Setup error:', error)
        return NextResponse.json(
            { error: error.message || 'Failed to setup account' },
            { status: 500 }
        )
    }
}

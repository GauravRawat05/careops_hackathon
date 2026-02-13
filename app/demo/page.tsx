import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function DemoPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-accent-50 p-4 min-w-[320px] overflow-x-hidden">
            <Card className="w-full max-w-3xl mx-auto shadow-xl border-neutral-200">
                <CardContent className="p-8 text-center space-y-6">
                    <h1 className="text-3xl font-bold text-primary-700">CareOps Demo</h1>
                    <p className="text-lg text-neutral-600 max-w-xl mx-auto">
                        Welcome to the interactive demo! This feature is coming soon to showcase the full power of our unified platform.
                    </p>
                    <div className="aspect-video bg-neutral-100 rounded-lg flex items-center justify-center border border-neutral-200">
                        <span className="text-neutral-400 font-medium">Demo Video Player Placeholder</span>
                    </div>
                    <div className="flex justify-center gap-4">
                        <Link href="/">
                            <Button variant="outline">Back Home</Button>
                        </Link>
                        <Link href="/sign-up">
                            <Button>Start Free Trial</Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

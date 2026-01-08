import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Privacy Policy',
}

export default function PrivacyPage() {
    return (
        <div className="bg-white min-h-screen py-12 md:py-24">
            <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
                <div className="prose prose-slate lg:prose-lg">
                    <p>
                        At SB Maintenance Ltd, we are committed to protecting your privacy. This policy outlines how we handle your personal information.
                    </p>

                    <h3>Information We Collect</h3>
                    <p>
                        When you contact us via our website or phone, we may collect:
                        <ul>
                            <li>Name</li>
                            <li>Phone Number</li>
                            <li>Email Address</li>
                            <li>Property Address (for quotes)</li>
                        </ul>
                    </p>

                    <h3>How We Use Your Information</h3>
                    <p>
                        We use your information solely to:
                        <ul>
                            <li>Provide quotes and services</li>
                            <li>Communicate regarding your job</li>
                            <li>Invoice for completed work</li>
                        </ul>
                    </p>

                    <h3>Data Security</h3>
                    <p>
                        We take reasonable steps to ensure your personal information is secure. We do not sell or share your data with third parties unless required by law or for debt collection purposes.
                    </p>

                    <h3>Contact Us</h3>
                    <p>
                        If you have any questions about this policy, please contact us at 0800 726 246.
                    </p>
                </div>
            </div>
        </div>
    )
}

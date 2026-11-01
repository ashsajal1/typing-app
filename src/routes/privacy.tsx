import { createFileRoute } from '@tanstack/react-router'
import { SEO } from '../components/SEO'
import { ArrowLeft, HomeIcon } from 'lucide-react'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/privacy')({
  component: () => (
    <>
      <SEO 
        title="Privacy Policy"
        description="Learn about how we collect, use, and protect your data in our typing practice application. Read our privacy policy to understand your rights and our practices."
        keywords={['privacy policy', 'data protection', 'typing app privacy', 'user data']}
      />
      <PrivacyComponent />
    </>
  ),
})

function PrivacyComponent() {
  return (
    <div className="min-h-screen w-screen overflow-hidden hm-surface flex items-start justify-center pt-12 relative">
      <div className="w-full max-w-4xl px-6 relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold hm-text mb-2">
            Privacy Policy
          </h1>
          <p className="hm-text-muted">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <div className="space-y-8">
          {/* Introduction */}
          <div className="hm-card">
            <div className="space-y-3">
              <h2 className="text-xl font-bold hm-text mb-2">
                Introduction
              </h2>
              <p className="hm-text leading-relaxed">
                We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you about how we look after your personal data when you visit our typing practice application and tell you about your privacy rights.
              </p>
            </div>
          </div>

          {/* Data Collection */}
          <div className="hm-card">
            <div className="space-y-4">
              <h2 className="text-xl font-bold hm-text mb-2">
                Data We Collect
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold hm-text mb-2">Practice Data</h3>
                  <ul className="list-disc list-inside hm-text space-y-2">
                    <li>Typing speed and accuracy metrics</li>
                    <li>Practice session duration</li>
                    <li>Error patterns and statistics</li>
                    <li>Custom text content you create</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold hm-text mb-2">Usage Data</h3>
                  <ul className="list-disc list-inside hm-text space-y-2">
                    <li>Browser type and version</li>
                    <li>Operating system</li>
                    <li>Time and date of access</li>
                    <li>Pages visited</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Data Usage */}
          <div className="hm-card">
            <div className="space-y-4">
              <h2 className="text-xl font-bold hm-text mb-2">
                How We Use Your Data
              </h2>
              <div className="space-y-4">
                <p className="hm-text">
                  We use your data to:
                </p>
                <ul className="list-disc list-inside hm-text space-y-2">
                  <li>Provide and improve our typing practice services</li>
                  <li>Track your progress and show statistics</li>
                  <li>Personalize your practice experience</li>
                  <li>Analyze and improve our application</li>
                  <li>Ensure the security of our services</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Data Storage */}
          <div className="hm-card">
            <div className="space-y-3">
              <h2 className="text-xl font-bold hm-text mb-2">
                Data Storage
              </h2>
              <p className="hm-text leading-relaxed">
                Your practice data is stored locally in your browser using localStorage. We do not store your personal data on our servers. This means your data remains on your device and is not transmitted to our servers.
              </p>
            </div>
          </div>

          {/* Your Rights */}
          <div className="hm-card">
            <div className="space-y-4">
              <h2 className="text-xl font-bold hm-text mb-2">
                Your Rights
              </h2>
              <div className="space-y-4">
                <p className="hm-text">
                  You have the right to:
                </p>
                <ul className="list-disc list-inside hm-text space-y-2">
                  <li>Access your practice data</li>
                  <li>Delete your practice data</li>
                  <li>Export your practice data</li>
                  <li>Clear your browser's localStorage</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="hm-card">
            <div className="space-y-3">
              <h2 className="text-xl font-bold hm-text mb-2">
                Contact Us
              </h2>
              <p className="hm-text leading-relaxed">
                If you have any questions about this privacy policy or our data practices, please contact us through our GitHub repository or Twitter account.
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-2 pt-6 border-t hm-border">
            <button
              onClick={() => history.back()}
              className="hm-btn-outline"
            >
              <ArrowLeft className="h-5 w-5" />
              Back
            </button>
            <Link to="/">
              <button className="hm-btn-outline">
                <HomeIcon className="h-5 w-5" />
                Go Home
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
} 
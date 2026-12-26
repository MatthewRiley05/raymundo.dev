import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Terms of Service — Resonance Weather",
    description: "Terms of Service for the Resonance Weather Android application by Matthew Raymundo.",
    alternates: {
        canonical: "/resonance/terms",
    },
};

const LAST_UPDATED = "December 26, 2026";

export default function ResonanceTermsPage() {
    return (
        <main className="mx-auto max-w-3xl px-6 py-16 text-zinc-200">
            <div className="mb-10 space-y-2">
                <Link
                    href="/"
                    className="inline-block text-sm text-zinc-400 transition-colors hover:text-zinc-100"
                >
                    ← raymundo.dev
                </Link>
                <h1 className="text-3xl font-semibold tracking-tight text-white">
                    Resonance Weather — Terms of Service
                </h1>
                <p className="text-sm text-zinc-400">Last updated: {LAST_UPDATED}</p>
            </div>

            <div className="space-y-8 text-sm leading-relaxed text-zinc-300">
                <section className="space-y-3">
                    <h2 className="text-lg font-medium text-white">1. Acceptance of Terms</h2>
                    <p>
                        By downloading, installing, or using Resonance Weather (
                        <code>dev.raymundo.resonanceweather</code>), you agree to these Terms of Service. If you do not
                        agree, please discontinue use and uninstall the application.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-medium text-white">2. Informational Weather Disclaimer</h2>
                    <p>
                        Weather forecasts, radar imagery, air quality readings, astronomical calculations, and severe
                        weather advisories displayed in Resonance Weather are provided for{" "}
                        <strong className="text-zinc-100">general informational purposes only</strong>. Meteorological
                        data comes from third-party agencies and automated models and may be delayed, incomplete, or
                        inaccurate.
                    </p>
                    <p>
                        Do not rely on Resonance Weather for aviation, maritime navigation, emergency response, or any
                        life-safety or property-critical decisions. Always follow official warnings and instructions
                        from your local meteorological agency and civil authorities.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-medium text-white">3. Resonance Pro, Subscriptions &amp; Refunds</h2>
                    <ul className="list-disc space-y-2 pl-5">
                        <li>
                            <strong className="text-zinc-100">Plans:</strong> Resonance Pro is offered as a recurring
                            Monthly or Yearly subscription, or as a one-time Lifetime purchase via Google Play Billing.
                        </li>
                        <li>
                            <strong className="text-zinc-100">Auto-Renewal &amp; Cancellation:</strong> Monthly and
                            Yearly subscriptions automatically renew through your Google Play account unless canceled at
                            least 24 hours before the end of the current billing period. You can manage or cancel your
                            subscription anytime in Google Play → Payments &amp; subscriptions.
                        </li>
                        <li>
                            <strong className="text-zinc-100">Lifetime Purchase:</strong> &ldquo;Lifetime&rdquo; grants
                            ongoing access to Resonance Pro features for the supported operational lifetime of the
                            Resonance Weather Android application, tied to the purchasing Google Play account.
                        </li>
                        <li>
                            <strong className="text-zinc-100">Refunds:</strong> All payments and refund requests are
                            processed by Google Play in accordance with Google Play&apos;s refund policies.
                        </li>
                    </ul>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-medium text-white">4. Service Availability &amp; Third-Party APIs</h2>
                    <p>
                        Resonance Weather depends on third-party data providers including MET Norway, Hong Kong
                        Observatory (HKO), Hong Kong EPD, NOAA / National Weather Service, Mapbox, Rainbow.ai, and
                        Xweather. We may modify, substitute, or discontinue specific data layers or providers at any
                        time to maintain reliability and sustainability.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-medium text-white">5. Acceptable Use</h2>
                    <p>
                        You agree not to reverse-engineer, abuse, scrape, or excessively load the app&apos;s radar proxy
                        or third-party APIs outside normal use of the Resonance Weather application.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-medium text-white">6. Limitation of Liability</h2>
                    <p>
                        Resonance Weather is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without
                        warranties of any kind. To the maximum extent permitted by applicable law, the developer is not
                        liable for any indirect, incidental, or consequential damages arising from your use of, or
                        inability to use, the application or its weather data.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-medium text-white">7. Contact</h2>
                    <p>
                        For support or questions regarding these Terms, contact{" "}
                        <a
                            href="mailto:matthewrileyraymundo@gmail.com"
                            className="text-zinc-100 underline underline-offset-4 hover:text-white"
                        >
                            matthewrileyraymundo@gmail.com
                        </a>
                        .
                    </p>
                </section>

                <div className="border-t border-zinc-800 pt-6 text-xs text-zinc-400">
                    Also see:{" "}
                    <Link
                        href="/resonance/privacy"
                        className="text-zinc-200 underline underline-offset-4 hover:text-white"
                    >
                        Privacy Policy
                    </Link>
                </div>
            </div>
        </main>
    );
}

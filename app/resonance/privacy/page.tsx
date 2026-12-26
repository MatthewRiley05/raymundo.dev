import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Privacy Policy — Resonance Weather",
    description: "Privacy Policy for the Resonance Weather Android application by Matthew Raymundo.",
    alternates: {
        canonical: "/resonance/privacy",
    },
};

const LAST_UPDATED = "December 26, 2026";

export default function ResonancePrivacyPage() {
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
                    Resonance Weather — Privacy Policy
                </h1>
                <p className="text-sm text-zinc-400">Last updated: {LAST_UPDATED}</p>
            </div>

            <div className="space-y-8 text-sm leading-relaxed text-zinc-300">
                <section className="space-y-3">
                    <h2 className="text-lg font-medium text-white">1. Overview</h2>
                    <p>
                        Resonance Weather (<code>dev.raymundo.resonanceweather</code>) is an independent Android weather
                        application developed by Matthew Raymundo. Your privacy matters: the app requires no user
                        account, does not maintain a user profile database, and does not sell or rent your personal
                        data.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-medium text-white">2. Information We Access &amp; How It Is Used</h2>
                    <ul className="list-disc space-y-2 pl-5">
                        <li>
                            <strong className="text-zinc-100">Location Data (Optional):</strong> With your permission,
                            Resonance Weather accesses your device&apos;s approximate or precise location solely to
                            fetch local forecasts, weather advisories, air quality, and map radar centered on your area.
                            You may revoke location permission at any time in Android Settings and use saved cities
                            instead.
                        </li>
                        <li>
                            <strong className="text-zinc-100">Saved Locations &amp; Preferences:</strong> Your saved
                            cities, units, theme choices, and cached weather snapshots are stored locally on your device
                            using Android DataStore and local app cache. They are not uploaded to a developer-owned user
                            database.
                        </li>
                        <li>
                            <strong className="text-zinc-100">Device Motion &amp; Orientation Sensors:</strong> If
                            enabled in Settings, accelerometer and rotation-vector sensors are processed strictly
                            on-device to power live card physics (Humidity tilt and Wind compass). Sensor data never
                            leaves your device.
                        </li>
                    </ul>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-medium text-white">3. Third-Party Services &amp; Data Processors</h2>
                    <p>
                        To deliver weather forecasts, geocoding, interactive radar, and optional subscriptions, the app
                        communicates with the following third-party providers. Each provider processes requests under
                        its own privacy policy:
                    </p>
                    <ul className="list-disc space-y-2 pl-5">
                        <li>
                            <strong className="text-zinc-100">Weather &amp; Air Quality Providers:</strong> MET Norway,
                            Hong Kong Observatory (HKO), Hong Kong Environmental Protection Department (EPD), and the US
                            National Weather Service (NOAA/NWS) receive coordinates solely to return weather and
                            advisory data.
                        </li>
                        <li>
                            <strong className="text-zinc-100">Mapbox:</strong> Provides interactive 3D map rendering and
                            location search. Mapbox may collect anonymized SDK telemetry in accordance with the{" "}
                            <a
                                href="https://www.mapbox.com/legal/privacy"
                                target="_blank"
                                rel="noreferrer"
                                className="text-zinc-100 underline underline-offset-4 hover:text-white"
                            >
                                Mapbox Privacy Policy
                            </a>
                            .
                        </li>
                        <li>
                            <strong className="text-zinc-100">Cloudflare Workers (Radar Tile Proxy):</strong> Weather
                            radar and cloud tiles from Rainbow.ai and Xweather are routed through a Cloudflare Worker to
                            protect API credentials and cache public map tiles at the edge. No user accounts or
                            persistent location histories are stored by the proxy.
                        </li>
                        <li>
                            <strong className="text-zinc-100">Google Play Billing:</strong> Resonance Pro subscriptions
                            and one-time lifetime purchases are processed entirely by Google Play. We never see or store
                            your payment card details.
                        </li>
                        <li>
                            <strong className="text-zinc-100">Advertising (Free Tier, When Enabled):</strong> Free-tier
                            users may be shown a single inline native advertisement served by Google AdMob. AdMob may
                            use advertising identifiers and consent signals as described in{" "}
                            <a
                                href="https://policies.google.com/technologies/ads"
                                target="_blank"
                                rel="noreferrer"
                                className="text-zinc-100 underline underline-offset-4 hover:text-white"
                            >
                                Google&apos;s Advertising Policy
                            </a>
                            . Resonance Pro disables all advertisements.
                        </li>
                    </ul>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-medium text-white">4. Data Retention &amp; Deletion</h2>
                    <p>
                        Because Resonance Weather does not create accounts or store personal profiles on developer
                        servers, you can delete all locally stored data at any time by tapping{" "}
                        <em>Clear Weather Cache</em> in Settings → General, clearing app data in Android Settings, or
                        uninstalling the app.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-medium text-white">5. Children&apos;s Privacy</h2>
                    <p>
                        Resonance Weather is a general-audience utility app and is not directed to children under 13. We
                        do not knowingly collect personal information from children.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-medium text-white">6. Changes to This Policy</h2>
                    <p>
                        We may update this Privacy Policy as new features or weather providers are added. The
                        &ldquo;Last updated&rdquo; date at the top of this page reflects the most recent revision.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-medium text-white">7. Contact</h2>
                    <p>
                        Questions or privacy requests can be sent to{" "}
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
                        href="/resonance/terms"
                        className="text-zinc-200 underline underline-offset-4 hover:text-white"
                    >
                        Terms of Service
                    </Link>
                </div>
            </div>
        </main>
    );
}

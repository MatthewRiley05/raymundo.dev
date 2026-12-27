import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
    title: "Privacy Policy — Resonance Weather",
    description: "Privacy Policy for the Resonance Weather Android application by Matthew Raymundo.",
    alternates: {
        canonical: "/resonance/privacy",
    },
};

const LAST_UPDATED = "December 27, 2026";

export default function ResonancePrivacyPage() {
    return (
        <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="mb-6 flex items-center justify-between gap-4">
                <Button variant="ghost" size="sm" asChild className="-ml-3">
                    <Link href="/">← raymundo.dev</Link>
                </Button>
                <Badge variant="secondary">Resonance Weather</Badge>
            </div>

            <Card>
                <CardHeader className="border-b">
                    <CardTitle className="text-2xl tracking-tight">Privacy Policy</CardTitle>
                    <CardDescription>
                        Last updated {LAST_UPDATED} · Package{" "}
                        <code className="bg-muted text-foreground rounded px-1.5 py-0.5 font-mono text-xs">
                            dev.raymundo.resonanceweather
                        </code>
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-8 text-justify text-sm leading-relaxed text-muted-foreground">
                    <section className="space-y-2.5">
                        <h2 className="text-left text-base font-semibold text-foreground">1. Overview</h2>
                        <p>
                            Resonance Weather is an independent Android weather application developed by Matthew
                            Raymundo. Your privacy matters: the app requires no user account, does not maintain a user
                            profile database, and does not sell or rent your personal data.
                        </p>
                    </section>

                    <section className="space-y-2.5">
                        <h2 className="text-left text-base font-semibold text-foreground">
                            2. Information We Access &amp; How It Is Used
                        </h2>
                        <ul className="list-disc space-y-2 pl-5">
                            <li>
                                <strong className="font-medium text-foreground">Location Data (Optional):</strong> With
                                your permission, Resonance Weather accesses your device&apos;s approximate or precise
                                location solely to fetch local forecasts, weather advisories, air quality, and map radar
                                centered on your area. You may revoke location permission at any time in Android
                                Settings and use saved cities instead.
                            </li>
                            <li>
                                <strong className="font-medium text-foreground">
                                    Saved Locations &amp; Preferences:
                                </strong>{" "}
                                Your saved cities, units, theme choices, and cached weather snapshots are stored locally
                                on your device using Android DataStore and local app cache. They are not uploaded to a
                                developer-owned user database.
                            </li>
                            <li>
                                <strong className="font-medium text-foreground">
                                    Device Motion &amp; Orientation Sensors:
                                </strong>{" "}
                                If enabled in Settings, accelerometer and rotation-vector sensors are processed strictly
                                on-device to power live card physics (Humidity tilt and Wind compass). Sensor data never
                                leaves your device.
                            </li>
                        </ul>
                    </section>

                    <section className="space-y-2.5">
                        <h2 className="text-left text-base font-semibold text-foreground">
                            3. Third-Party Services &amp; Data Processors
                        </h2>
                        <p>
                            To deliver weather forecasts, geocoding, interactive radar, and optional subscriptions, the
                            app communicates with the following third-party providers. Each provider processes requests
                            under its own privacy policy:
                        </p>
                        <ul className="list-disc space-y-2 pl-5">
                            <li>
                                <strong className="font-medium text-foreground">
                                    Weather &amp; Air Quality Providers:
                                </strong>{" "}
                                Depending on your location, coordinates are sent solely to return weather, air quality,
                                and advisory data from official regional agencies (AEMET, BMKG, CWA, DMI, DWD via Bright
                                Sky, ECCC, GeoSphere, HKO paired with HK EPD, IMGW-PIB, IPMA, JMA, LHMT, MET Malaysia,
                                Met Office, M&eacute;t&eacute;o-France, NEA, and NOAA/NWS), an optional user-configured
                                Open-Meteo BYOK endpoint, or MET Norway as a global fallback.
                            </li>
                            <li>
                                <strong className="font-medium text-foreground">Mapbox:</strong> Provides interactive 3D
                                map rendering and location search. Mapbox may collect anonymized SDK telemetry in
                                accordance with the{" "}
                                <a
                                    href="https://www.mapbox.com/legal/privacy"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
                                >
                                    Mapbox Privacy Policy
                                </a>
                                .
                            </li>
                            <li>
                                <strong className="font-medium text-foreground">
                                    Cloudflare Workers (API &amp; Radar Tile Proxy):
                                </strong>{" "}
                                Weather radar and cloud tiles from Rainbow.ai and Xweather, as well as selected regional
                                weather agency requests (AEMET, CWA, Met Office, and M&eacute;t&eacute;o-France), are
                                routed through a Cloudflare Worker to protect API credentials and cache responses at the
                                edge. No user accounts or persistent location histories are stored by the proxy.
                            </li>
                            <li>
                                <strong className="font-medium text-foreground">Google Play Billing:</strong> Resonance
                                Pro subscriptions and one-time lifetime purchases are processed entirely by Google Play.
                                We never see or store your payment card details.
                            </li>
                            <li>
                                <strong className="font-medium text-foreground">Advertising (Free Tier):</strong>{" "}
                                Free-tier users may be shown a single inline native advertisement served by Google
                                AdMob. AdMob may use advertising identifiers and consent signals as described in{" "}
                                <a
                                    href="https://policies.google.com/technologies/ads"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
                                >
                                    Google&apos;s Advertising Policy
                                </a>
                                . Resonance Pro disables all advertisements.
                            </li>
                        </ul>
                    </section>

                    <section className="space-y-2.5">
                        <h2 className="text-left text-base font-semibold text-foreground">
                            4. Data Retention &amp; Deletion
                        </h2>
                        <p>
                            Because Resonance Weather does not create accounts or store personal profiles on developer
                            servers, you can delete all locally stored data at any time by tapping{" "}
                            <em>Clear Weather Cache</em> in Settings → General, clearing app data in Android Settings,
                            or uninstalling the app.
                        </p>
                    </section>

                    <section className="space-y-2.5">
                        <h2 className="text-left text-base font-semibold text-foreground">
                            5. Children&apos;s Privacy
                        </h2>
                        <p>
                            Resonance Weather is a general-audience utility app and is not directed to children under
                            13. We do not knowingly collect personal information from children.
                        </p>
                    </section>

                    <section className="space-y-2.5">
                        <h2 className="text-left text-base font-semibold text-foreground">6. Changes to This Policy</h2>
                        <p>
                            We may update this Privacy Policy as new features or weather providers are added. The
                            &ldquo;Last updated&rdquo; date above reflects the most recent revision.
                        </p>
                    </section>

                    <section className="space-y-2.5">
                        <h2 className="text-left text-base font-semibold text-foreground">7. Contact</h2>
                        <p>
                            Questions or privacy requests can be sent to{" "}
                            <a
                                href="mailto:matthewrileyraymundo@gmail.com"
                                className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
                            >
                                matthewrileyraymundo@gmail.com
                            </a>
                            .
                        </p>
                    </section>
                </CardContent>

                <CardFooter className="justify-between border-t">
                    <span className="text-xs text-muted-foreground">Resonance Weather Legal</span>
                    <Button variant="outline" size="sm" asChild>
                        <Link href="/resonance/terms">Read Terms of Service</Link>
                    </Button>
                </CardFooter>
            </Card>
        </main>
    );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
    title: "Terms of Service — Resonance Weather",
    description: "Terms of Service for the Resonance Weather Android application by Matthew Raymundo.",
    alternates: {
        canonical: "/resonance/terms",
    },
};

const LAST_UPDATED = "December 27, 2026";

export default function ResonanceTermsPage() {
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
                    <CardTitle className="text-2xl tracking-tight">Terms of Service</CardTitle>
                    <CardDescription>
                        Last updated {LAST_UPDATED} · Package{" "}
                        <code className="bg-muted text-foreground rounded px-1.5 py-0.5 font-mono text-xs">
                            dev.raymundo.resonanceweather
                        </code>
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-8 text-justify text-sm leading-relaxed text-muted-foreground">
                    <section className="space-y-2.5">
                        <h2 className="text-left text-base font-semibold text-foreground">1. Acceptance of Terms</h2>
                        <p>
                            By downloading, installing, or using Resonance Weather, you agree to these Terms of Service.
                            If you do not agree, please discontinue use and uninstall the application.
                        </p>
                    </section>

                    <section className="space-y-2.5">
                        <h2 className="text-left text-base font-semibold text-foreground">
                            2. Informational Weather Disclaimer
                        </h2>
                        <p>
                            Weather forecasts, radar imagery, air quality readings, astronomical calculations, and
                            severe weather advisories displayed in Resonance Weather are provided for{" "}
                            <strong className="font-medium text-foreground">general informational purposes only</strong>
                            . Meteorological data comes from third-party agencies and automated models and may be
                            delayed, incomplete, or inaccurate.
                        </p>
                        <p>
                            Do not rely on Resonance Weather for aviation, maritime navigation, emergency response, or
                            any life-safety or property-critical decisions. Always follow official warnings and
                            instructions from your local meteorological agency and civil authorities.
                        </p>
                    </section>

                    <section className="space-y-2.5">
                        <h2 className="text-left text-base font-semibold text-foreground">
                            3. Resonance Pro, Subscriptions &amp; Refunds
                        </h2>
                        <ul className="list-disc space-y-2 pl-5">
                            <li>
                                <strong className="font-medium text-foreground">Plans:</strong> Resonance Pro is offered
                                as a recurring Monthly or Yearly subscription, or as a one-time Lifetime purchase via
                                Google Play Billing.
                            </li>
                            <li>
                                <strong className="font-medium text-foreground">
                                    Auto-Renewal &amp; Cancellation:
                                </strong>{" "}
                                Monthly and Yearly subscriptions automatically renew through your Google Play account
                                unless canceled at least 24 hours before the end of the current billing period. You can
                                manage or cancel your subscription anytime in Google Play → Payments &amp;
                                subscriptions.
                            </li>
                            <li>
                                <strong className="font-medium text-foreground">Lifetime Purchase:</strong>{" "}
                                &ldquo;Lifetime&rdquo; grants ongoing access to Resonance Pro features for the supported
                                operational lifetime of the Resonance Weather Android application, tied to the
                                purchasing Google Play account.
                            </li>
                            <li>
                                <strong className="font-medium text-foreground">Advertising &amp; Free Tier:</strong>{" "}
                                The free tier may display a single inline native advertisement served by Google AdMob.
                                Upgrading to Resonance Pro removes all advertisements across the app.
                            </li>
                            <li>
                                <strong className="font-medium text-foreground">Refunds:</strong> All payments and
                                refund requests are processed by Google Play in accordance with Google Play&apos;s
                                refund policies.
                            </li>
                        </ul>
                    </section>

                    <section className="space-y-2.5">
                        <h2 className="text-left text-base font-semibold text-foreground">
                            4. Service Availability &amp; Third-Party APIs
                        </h2>
                        <p>
                            Resonance Weather depends on third-party data providers including 17 official regional
                            meteorological agencies (AEMET, BMKG, CWA, DMI, DWD via Bright Sky, ECCC, GeoSphere, HKO
                            paired with HK EPD, IMGW-PIB, IPMA, JMA, LHMT, MET Malaysia, Met Office,
                            M&eacute;t&eacute;o-France, NEA, and NOAA / National Weather Service), optional
                            user-supplied Open-Meteo BYOK endpoints, MET Norway as a global fallback, Mapbox,
                            Rainbow.ai, and Xweather. We may modify, substitute, or discontinue specific data layers or
                            providers at any time to maintain reliability and sustainability.
                        </p>
                    </section>

                    <section className="space-y-2.5">
                        <h2 className="text-left text-base font-semibold text-foreground">5. Acceptable Use</h2>
                        <p>
                            You agree not to reverse-engineer, abuse, scrape, or excessively load the app&apos;s radar
                            proxy or third-party APIs outside normal use of the Resonance Weather application.
                        </p>
                    </section>

                    <section className="space-y-2.5">
                        <h2 className="text-left text-base font-semibold text-foreground">
                            6. Limitation of Liability
                        </h2>
                        <p>
                            Resonance Weather is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without
                            warranties of any kind. To the maximum extent permitted by applicable law, the developer is
                            not liable for any indirect, incidental, or consequential damages arising from your use of,
                            or inability to use, the application or its weather data.
                        </p>
                    </section>

                    <section className="space-y-2.5">
                        <h2 className="text-left text-base font-semibold text-foreground">7. Contact</h2>
                        <p>
                            For support or questions regarding these Terms, contact{" "}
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
                        <Link href="/resonance/privacy">Read Privacy Policy</Link>
                    </Button>
                </CardFooter>
            </Card>
        </main>
    );
}

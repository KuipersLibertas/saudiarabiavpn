import type { Metadata } from "next";

// Source of truth: reports/legal/ in the ksa_app repo. Used by both
// Saudi Arabia VPN and Sahara VPN, which link here from the app.
export const metadata: Metadata = {
    title: "Privacy Policy - Saudi Arabia VPN & Sahara VPN",
};

export default function Privacy() {
    return (
        <div className="bg-sand-light min-h-screen py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                    <h1 className="text-4xl font-bold text-slate-dark mb-2">Privacy Policy</h1>
                    <p className="text-lg text-slate-dark/70 mb-8">Saudi Arabia VPN and Sahara VPN</p>

                    <div className="prose prose-lg max-w-none text-slate-dark/80 space-y-6">
                        <p className="text-sm text-slate-dark/60 italic">Last updated: December 11, 2026</p>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">1. Who is responsible</h2>
                            <p><strong>Kuipers Libertas B.V.</strong>, registered with the Dutch Chamber of Commerce (KvK) under number 12055775, P.O. Box 2162, 1200 CD Hilversum, the Netherlands, is the controller of the personal data processed through the Saudi Arabia VPN and Sahara VPN apps and the website saudiarabiavpn.app, which serves both apps. Contact: <a href="mailto:support@saudiarabiavpn.app" className="font-semibold text-slate-dark underline hover:text-app-teal">support@saudiarabiavpn.app</a>.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">2. Our no-logs commitment</h2>
                            <p>We do <strong>not</strong> collect or store:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>the websites you visit, or the content or destination of your traffic;</li>
                                <li>your DNS queries;</li>
                                <li>your original IP address linked to your VPN session or activity;</li>
                                <li>logs of when you connected and to which server, linked to you.</li>
                            </ul>
                            <p>Our VPN servers are virtual private servers that we rent from several hosting providers and configure and manage ourselves. While you are connected, the server needs your IP address in memory to route your traffic; we configure our servers so that it is not written to a log. The hosting providers supply the server capacity and network only; they do not operate the VPN software, and the connection between your device and our server is encrypted. The connection between your device and our VPN servers is encrypted using the OpenVPN protocol.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">3. What we do process, and why</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-base border-collapse">
                                    <thead><tr><th className="text-left font-semibold text-slate-dark border-b border-slate-dark/20 p-2 align-top">Data</th><th className="text-left font-semibold text-slate-dark border-b border-slate-dark/20 p-2 align-top">Purpose</th><th className="text-left font-semibold text-slate-dark border-b border-slate-dark/20 p-2 align-top">Legal basis (GDPR)</th><th className="text-left font-semibold text-slate-dark border-b border-slate-dark/20 p-2 align-top">Processed by</th></tr></thead>
                                    <tbody>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Technical request data (IP address, app version, platform), when the app loads the server list</td><td className="border-b border-slate-dark/10 p-2 align-top">Running the VPN service</td><td className="border-b border-slate-dark/10 p-2 align-top">Contract (art. 6(1)(b))</td><td className="border-b border-slate-dark/10 p-2 align-top">Our backend servers, hosted by Vultr in Amsterdam (the Netherlands) and New Delhi (India)</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Push notification token, only if you agreed on the consent screen</td><td className="border-b border-slate-dark/10 p-2 align-top">Sending service notifications</td><td className="border-b border-slate-dark/10 p-2 align-top">Consent (art. 6(1)(a))</td><td className="border-b border-slate-dark/10 p-2 align-top">Google Firebase Cloud Messaging; Apple Push Notification service</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Subscription status and purchase history, linked to an anonymous profile ID</td><td className="border-b border-slate-dark/10 p-2 align-top">Unlocking Premium and restoring purchases</td><td className="border-b border-slate-dark/10 p-2 align-top">Contract</td><td className="border-b border-slate-dark/10 p-2 align-top">Adapty; Apple App Store or Google Play</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Diagnostics and usage: crash reports, app performance, screens and features used, VPN connection events and error codes, device model, OS version, approximate country</td><td className="border-b border-slate-dark/10 p-2 align-top">Fixing problems and improving reliability</td><td className="border-b border-slate-dark/10 p-2 align-top"><strong>Consent</strong>, asked on first launch; you can use the app without it</td><td className="border-b border-slate-dark/10 p-2 align-top">Google Firebase (Analytics, Crashlytics, Performance)</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Advertising identifier and ad interaction data (free version only)</td><td className="border-b border-slate-dark/10 p-2 align-top">Showing ads and measuring them</td><td className="border-b border-slate-dark/10 p-2 align-top">Consent where required (Google consent form in the EEA/UK; Apple App Tracking Transparency on iOS); otherwise non-personalised ads</td><td className="border-b border-slate-dark/10 p-2 align-top">Google AdMob</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">App configuration requests</td><td className="border-b border-slate-dark/10 p-2 align-top">Remote settings and feature switches</td><td className="border-b border-slate-dark/10 p-2 align-top">Legitimate interest (art. 6(1)(f))</td><td className="border-b border-slate-dark/10 p-2 align-top">Google Firebase Remote Config</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Website visits to saudiarabiavpn.app: IP address and browser data in server logs</td><td className="border-b border-slate-dark/10 p-2 align-top">Delivering and securing the website</td><td className="border-b border-slate-dark/10 p-2 align-top">Legitimate interest (art. 6(1)(f))</td><td className="border-b border-slate-dark/10 p-2 align-top">Vercel (website hosting)</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Website usage statistics (pages visited, device and browser type, approximate location), using Google Analytics cookies</td><td className="border-b border-slate-dark/10 p-2 align-top">Understanding how the website is used</td><td className="border-b border-slate-dark/10 p-2 align-top">Consent (art. 6(1)(a))</td><td className="border-b border-slate-dark/10 p-2 align-top">Google Analytics</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Your email address and message, if you contact support</td><td className="border-b border-slate-dark/10 p-2 align-top">Answering your question</td><td className="border-b border-slate-dark/10 p-2 align-top">Legitimate interest / contract</td><td className="border-b border-slate-dark/10 p-2 align-top">Namecheap (email hosting)</td></tr>
                                    </tbody>
                                </table>
                            </div>
                            <p>We do not create user accounts. We do not ask for your name, and we do not use location services (no GPS); “approximate country” is derived from your IP address by Google Firebase. We do not sell your personal data.</p>
                            <p>Your payment details are handled by Apple or Google. We never see your card details.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">4. Third parties</h2>
                            <p>We share data only with the service providers above the hosting providers of our backend and VPN servers (Vultr and others), our website host (Vercel) and our email provider (Namecheap), who process it for us under data processing agreements, or under their own terms where they act as independent controllers (Apple, Google Play, and Google AdMob for personalised ads). Their privacy policies:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Google (Firebase, AdMob): <a href="https://policies.google.com/privacy" className="font-semibold text-slate-dark underline hover:text-app-teal" target="_blank" rel="noopener noreferrer">policies.google.com/privacy</a></li>
                                <li>Adapty: <a href="https://adapty.io/privacy" className="font-semibold text-slate-dark underline hover:text-app-teal" target="_blank" rel="noopener noreferrer">adapty.io/privacy</a></li>
                                <li>Apple: <a href="https://apple.com/legal/privacy" className="font-semibold text-slate-dark underline hover:text-app-teal" target="_blank" rel="noopener noreferrer">apple.com/legal/privacy</a></li>
                            </ul>
                            <p>We may disclose data if a Dutch court or competent authority requires it by law. Because of our no-logs commitment, we hold no record of your browsing activity to disclose.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">5. Transfers outside the EEA</h2>
                            <p>Some of our providers process data outside the European Economic Area (EEA):</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>our backend server in <strong>New Delhi, India</strong> (hosted by Vultr);</li>
                                <li>Google, Adapty, Vultr, Vercel and Namecheap, which may process data in the <strong>United States</strong>;</li>
                                <li>our <strong>VPN servers</strong>, which are located in several countries around the world. The available locations change regularly and are shown in the app. While you are connected, your traffic is routed through the server location you choose.</li>
                            </ul>
                            <p>Where personal data leaves the EEA, we rely on an adequacy decision of the European Commission (including the EU-US Data Privacy Framework, where the provider is certified) or on the European Commission’s Standard Contractual Clauses.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">6. How long we keep data</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-base border-collapse">
                                    <thead><tr><th className="text-left font-semibold text-slate-dark border-b border-slate-dark/20 p-2 align-top">Data</th><th className="text-left font-semibold text-slate-dark border-b border-slate-dark/20 p-2 align-top">Retention</th></tr></thead>
                                    <tbody>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">VPN traffic, DNS, browsing</td><td className="border-b border-slate-dark/10 p-2 align-top">Not stored</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Backend server request logs</td><td className="border-b border-slate-dark/10 p-2 align-top">30 days</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Push token</td><td className="border-b border-slate-dark/10 p-2 align-top">Until you switch off diagnostics, turn off notifications or uninstall the App</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Subscription data (Adapty)</td><td className="border-b border-slate-dark/10 p-2 align-top">For as long as you have a subscription, then up to 2 years for questions and disputes</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Firebase Analytics</td><td className="border-b border-slate-dark/10 p-2 align-top">2 months</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Crashlytics</td><td className="border-b border-slate-dark/10 p-2 align-top">90 days</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Website server logs</td><td className="border-b border-slate-dark/10 p-2 align-top">Short-term, as kept by Vercel</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Google Analytics (website)</td><td className="border-b border-slate-dark/10 p-2 align-top">2 months</td></tr>
                                        <tr><td className="border-b border-slate-dark/10 p-2 align-top">Support emails</td><td className="border-b border-slate-dark/10 p-2 align-top">Up to 12 months after your question is handled</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">7. Your choices and rights</h2>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong>Diagnostics:</strong> you can decline on first launch, or change your choice at any time with the “Share diagnostics” switch in the app menu.</li>
                                <li><strong>Ads:</strong> on iOS you can refuse tracking (Settings &gt; Privacy &gt; Tracking). In the EEA/UK you can change your ad consent through “Ad privacy options” in the app menu. You can reset or delete your advertising ID in your device settings.</li>
                                <li><strong>Notifications:</strong> you can switch them off in your device settings.</li>
                            </ul>
                            <p>Under the GDPR you have the right to access, rectify and delete your data, to restrict or object to processing, to data portability, and to withdraw consent at any time. Withdrawing consent does not affect processing that happened before. Email <a href="mailto:support@saudiarabiavpn.app" className="font-semibold text-slate-dark underline hover:text-app-teal">support@saudiarabiavpn.app</a>; we answer within one month. Because we have no accounts, we may ask for your App Store or Google Play purchase receipt (order number) to find your data.</p>
                            <p>You have the right to complain to the Dutch data protection authority, the <strong>Autoriteit Persoonsgegevens</strong> (<a href="https://autoriteitpersoonsgegevens.nl" className="font-semibold text-slate-dark underline hover:text-app-teal" target="_blank" rel="noopener noreferrer">autoriteitpersoonsgegevens.nl</a>), or to the authority in your own country.</p>
                            <p><strong>California residents:</strong> we do not sell personal information. Where personalised ads count as “sharing” under the CCPA, you can opt out by refusing ad tracking as described above or by emailing us.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">8. Children</h2>
                            <p>The App is not intended for children under 16. We do not knowingly collect data from children. Contact us if you believe a child has given us personal data.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">9. Security</h2>
                            <p>We use encryption in transit, access controls and minimal data collection. No system is completely secure, but we will notify you and the authorities of a breach where the law requires.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">10. Changes</h2>
                            <p>We will post updates here and change the date at the top. Material changes will also be announced in the App.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">11. Contact</h2>
                            <p>Kuipers Libertas B.V. · KvK 12055775 · P.O. Box 2162, 1200 CD Hilversum, the Netherlands · <a href="mailto:support@saudiarabiavpn.app" className="font-semibold text-slate-dark underline hover:text-app-teal">support@saudiarabiavpn.app</a></p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}

import type { Metadata } from "next";

// Source of truth: reports/legal/ in the ksa_app repo. Used by both
// Saudi Arabia VPN and Sahara VPN, which link here from the app.
export const metadata: Metadata = {
    title: "Terms of Use - Saudi Arabia VPN & Sahara VPN",
};

export default function Terms() {
    return (
        <div className="bg-sand-light min-h-screen py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                    <h1 className="text-4xl font-bold text-slate-dark mb-2">Terms of Use</h1>
                    <p className="text-lg text-slate-dark/70 mb-8">Saudi Arabia VPN and Sahara VPN</p>

                    <div className="prose prose-lg max-w-none text-slate-dark/80 space-y-6">
                        <p className="text-sm text-slate-dark/60 italic">Last updated: December 11, 2026</p>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">1. Who we are</h2>
                            <p>Saudi Arabia VPN and Sahara VPN (the “App”) are provided by <strong>Kuipers Libertas B.V.</strong>, a private limited company registered in the Netherlands under Chamber of Commerce (KvK) number 12055775. Postal address: P.O. Box 2162, 1200 CD Hilversum, the Netherlands. Email: <a href="mailto:support@saudiarabiavpn.app" className="font-semibold text-slate-dark underline hover:text-app-teal">support@saudiarabiavpn.app</a>. “We” and “us” refer to Kuipers Libertas B.V.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">2. Agreement</h2>
                            <p>By downloading or using the App you accept these Terms and our <a href="/privacy" className="font-semibold text-slate-dark underline hover:text-app-teal">Privacy Policy</a>. If you do not agree, do not use the App. You must be at least 16 years old, or have permission from a parent or guardian.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">3. The service</h2>
                            <p>The App gives you access to a virtual private network (VPN). It encrypts the connection between your device and our VPN servers. We offer:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>a <strong>free version</strong>, which shows ads and may limit connection time, servers or speed; and</li>
                                <li><strong>Premium</strong>, a paid subscription without ads and with access to all servers.</li>
                            </ul>
                            <p>The features of each version are shown in the App and may change over time. A VPN protects the connection between your device and our server. It does not make you anonymous, does not protect you against malware or phishing, and cannot guarantee that a website, app or streaming service will be reachable.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">4. Your responsibility for lawful use</h2>
                            <p>The laws on using VPN services differ per country. <strong>You are responsible for making sure that your use of the App is allowed where you are</strong>, and for complying with the terms of the websites and services you use through it. You may not use the App to:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>break any applicable law or infringe anyone’s rights;</li>
                                <li>send spam, distribute malware, or attack, scan or gain unauthorised access to systems or networks;</li>
                                <li>harass, threaten or defraud others, or share content that exploits children;</li>
                                <li>overload or disrupt our servers, or resell or share access to the service.</li>
                            </ul>
                            <p>We may restrict or end your access if you seriously or repeatedly break this section.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">5. Subscriptions, trials and payment</h2>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Premium is sold as an auto-renewing subscription through the <strong>Apple App Store</strong> or <strong>Google Play</strong>. The price, period and any free trial are shown before you buy. Payment is handled by Apple or Google, under their terms.</li>
                                <li>The subscription renews automatically at the end of each period, unless you cancel at least 24 hours before it ends. You can cancel in your App Store or Google Play account settings. Deleting the App does not cancel it.</li>
                                <li>If a free trial is offered, you are charged when the trial ends unless you cancel before then.</li>
                                <li>Refunds are handled by Apple or Google under their policies. This does not limit your mandatory rights as a consumer.</li>
                                <li><strong>Right of withdrawal (EU/EEA consumers):</strong> by starting a subscription, you ask us to start providing the service immediately. You acknowledge that you lose your 14-day right of withdrawal once the service has started.</li>
                                <li>We may change prices for future periods. Apple or Google will notify you in advance, and you can cancel before the new price applies.</li>
                                <li>Promotional or redeem codes are valid only for the period stated and cannot be exchanged for money.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">6. Ads in the free version</h2>
                            <p>The free version shows ads provided by Google AdMob. Some features, such as extra free time, may be unlocked by watching an ad. See the Privacy Policy for how ad data is used.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">7. Availability and changes</h2>
                            <p>We try to keep the service available and fast, but we cannot guarantee uninterrupted availability, a specific speed, or that every server location is always available. We may change, add or remove features or server locations. If we make a change that significantly reduces what paying subscribers get, we will tell you in advance where reasonably possible, and you may cancel.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">8. Licence and intellectual property</h2>
                            <p>We grant you a personal, non-exclusive, non-transferable licence to use the App on devices you own or control, for as long as these Terms apply. All rights in the App, its name and logos belong to Kuipers Libertas B.V. You may not copy, modify, reverse engineer or redistribute the App, except where the law expressly allows it.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">9. Liability</h2>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>The App is provided as it is. To the extent the law allows, we give no guarantees beyond those in these Terms.</li>
                                <li>We are not liable for indirect or consequential damage, such as loss of profit or data, or for damage caused by the websites and services you access through the App.</li>
                                <li>Our total liability is limited to the amount you paid us in the 12 months before the event that caused the damage, or €100 if you used only the free version.</li>
                                <li>These limits do not apply to damage caused by our intent or gross negligence, or where mandatory law does not allow a limitation.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">10. Ending the agreement</h2>
                            <p>You may stop using the App and cancel your subscription at any time. We may suspend or end your access if you seriously breach these Terms, or if we stop offering the App. In the latter case we will give reasonable notice and Apple or Google will handle any refund of prepaid periods.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">11. Changes to these Terms</h2>
                            <p>We may update these Terms. Material changes will be announced in the App or on our website at least 30 days before they take effect. If you do not agree, you may stop using the App and cancel before that date.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">12. Apple-specific terms</h2>
                            <p>If you downloaded the App from the Apple App Store: these Terms are between you and Kuipers Libertas B.V., not Apple. Apple has no obligation to provide maintenance or support and is not responsible for any claims relating to the App. Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them against you. Apple’s Standard Licensed Application End User License Agreement also applies, to the extent it does not conflict with these Terms.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">13. Governing law and disputes</h2>
                            <p>These Terms, and any dispute arising from them or from your use of the App, are governed by <strong>the laws of the Netherlands</strong>. The United Nations Convention on Contracts for the International Sale of Goods (CISG) does not apply.</p>
                            <p>Disputes will be submitted to the competent court of the District Court of Midden-Nederland (Rechtbank Midden-Nederland).</p>
                            <p>If you are a consumer living in the EU/EEA, this choice of law does not take away the protection of mandatory consumer law in your country of residence, and you may also bring a claim before the courts of that country.</p>
                            <p>Please contact us first at <a href="mailto:support@saudiarabiavpn.app" className="font-semibold text-slate-dark underline hover:text-app-teal">support@saudiarabiavpn.app</a>; most issues can be solved that way.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-dark mt-8 mb-4">14. Contact</h2>
                            <p>Kuipers Libertas B.V. · KvK 12055775 · P.O. Box 2162, 1200 CD Hilversum, the Netherlands · <a href="mailto:support@saudiarabiavpn.app" className="font-semibold text-slate-dark underline hover:text-app-teal">support@saudiarabiavpn.app</a></p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}

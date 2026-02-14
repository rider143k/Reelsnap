import { Header } from "@/app/(home)/_components/header";
import { Footer } from "@/app/(home)/_components/footer";
import { Metadata } from "next";
import { CheckCircle2, Shield, Globe, Users } from "lucide-react";

export const metadata: Metadata = {
    title: "About Us - ReelSnap",
    description: "Learn about ReelSnap, the leading Instagram video and content downloader. Our mission is to provide fast, free, and secure downloading tools for everyone.",
};

export default function AboutPage() {
    return (
        <>
            <Header />
            <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
                <main className="container mx-auto max-w-5xl px-4 py-12">
                    {/* Hero Section */}
                    <div className="text-center mb-16 space-y-4">
                        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                            About ReelSnap
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            We are dedicated to providing the best tools for saving your favorite social media moments. Fast, free, and always secure.
                        </p>
                    </div>

                    {/* Mission & Vision */}
                    <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                                Our Mission
                            </h2>
                            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                                At <strong>ReelSnap</strong>, our mission is simple: to empower users to save and cherish content from Instagram without barriers. We believe that content should be accessible offline, whether it&apos;s a memorable photo, an inspiring reel, or an educational video.
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                                We strive to build tools that are user-friendly, privacy-focused, and accessible to everyone on any device, completely free of charge.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 text-center">
                                <div className="mx-auto bg-blue-100 dark:bg-blue-900 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-blue-600 dark:text-blue-300">
                                    <Globe className="w-6 h-6" />
                                </div>
                                <h3 className="font-bold text-lg">Global Reach</h3>
                            </div>
                            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 text-center">
                                <div className="mx-auto bg-green-100 dark:bg-green-900 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-green-600 dark:text-green-300">
                                    <Users className="w-6 h-6" />
                                </div>
                                <h3 className="font-bold text-lg">User Focused</h3>
                            </div>
                            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 text-center">
                                <div className="mx-auto bg-purple-100 dark:bg-purple-900 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-purple-600 dark:text-purple-300">
                                    <Shield className="w-6 h-6" />
                                </div>
                                <h3 className="font-bold text-lg">Secure</h3>
                            </div>
                            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 text-center">
                                <div className="mx-auto bg-orange-100 dark:bg-orange-900 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-orange-600 dark:text-orange-300">
                                    <CheckCircle2 className="w-6 h-6" />
                                </div>
                                <h3 className="font-bold text-lg">Reliable</h3>
                            </div>
                        </div>
                    </div>

                    {/* What We Offer */}
                    <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 shadow-lg mb-20">
                        <h2 className="text-3xl font-bold text-center mb-10">What We Offer</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="space-y-4">
                                <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400">Comprehensive Tools</h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    We support all major Instagram formats: Reels, Videos, Photos, Stories, and IGTV. One stop for everything.
                                </p>
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-xl font-bold text-purple-600 dark:text-purple-400">High Quality</h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    We never compromise on quality. Download media in its original resolution, up to 4K definition.
                                </p>
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-xl font-bold text-green-600 dark:text-green-400">Always Free</h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Our service is 100% free. No subscriptions, no hidden fees, and no mandatory sign-ups.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="prose dark:prose-invert max-w-none">
                        <h3>Who We Are</h3>
                        <p>
                            ReelSnap was founded by a team of tech enthusiasts who realized the need for a simple, reliable, and privacy-respecting downloader tool.
                            We saw too many sites filled with intrusive ads and malicious pop-ups. We wanted to create a clean specific alternative.
                        </p>

                        <h3>Our Commitment to Privacy</h3>
                        <p>
                            We take your privacy seriously. ReelSnap operates as a tool to fetch public content. We do not:
                        </p>
                        <ul>
                            <li>Store your download history.</li>
                            <li>Ask for your personal information.</li>
                            <li>Require you to create an account.</li>
                            <li>Track your browsing behavior outside our site.</li>
                        </ul>
                    </div>
                </main>
            </div>
            <Footer />
        </>
    );
}

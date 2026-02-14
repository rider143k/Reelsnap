import { ContentDownloader } from "@/components/content-downloader";

import { FAQSchema } from "@/components/seo/faq-schema";
import { SEOContent } from "@/components/seo/seo-content";
import { Header } from "@/app/(home)/_components/header";
import { Footer } from "@/app/(home)/_components/footer";
import { TabNavigation } from "@/components/tab-navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Instagram Reels Downloader - Download Reels Audio & Video | 1080p",
    description: "Download Instagram Reels videos in MP4 and Audio in MP3. Free, unlimited, high-quality saver. No watermark, no login needed. Works on Android, iPhone, PC.",
    keywords: "instagram reels downloader, download instagram reels, save reels to gallery, instagram reels saver, download reels audio, ig reels download link, high quality reels downloader",
    alternates: {
        canonical: "/reels",
    },
};

export default function ReelsPage() {
    const howItWorks = [
        "Open Instagram app or website and go to the Reel you want to save.",
        "Tap the three dots (...) or Share icon and click 'Copy Link'.",
        "Paste the copied URL into the box above and hit 'Download'.",
        "Choose to download the Video or Audio and let it save to your gallery.",
        "Enjoy watching your Reels offline anytime!"
    ];

    const faqs = [
        {
            question: "Is it free to download Instagram Reels?",
            answer: "Yes, our Instagram Reels Downloader is 100% free. You can download unlimited reels without any hidden costs or subscription fees."
        },
        {
            question: "Can I download Reels from a private account?",
            answer: "We respect user privacy. You can only download Reels from public Instagram accounts. If an account is private, you won't be able to fetch its content using our tool."
        },
        {
            question: "Do you add watermarks to the downloaded videos?",
            answer: "No! We believe in quality. All downloaded Reels are clean, original quality, and contain <strong>no watermarks</strong> or logos from our site."
        },
        {
            question: "Where are the videos saved on my phone?",
            answer: "On Android and iPhone, videos are usually saved to your 'Downloads' folder or directly to your 'Photos' / 'Gallery' app, depending on your browser settings."
        },
        {
            question: "Does this work on PC or Mac?",
            answer: "Absolutely. Our tool is web-based, so it works perfectly on Windows, Mac, Linux, and any device with a modern web browser like Chrome, Safari, or Firefox."
        }
    ];

    return (
        <>
            <Header />
            <div className="flex min-h-screen flex-col bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
                <TabNavigation />
                <div className="flex flex-1 flex-col items-center px-4 py-6 sm:py-8 md:py-12">
                    <ContentDownloader
                        contentType="reels"
                        title="Instagram Reels Downloader"
                        description="Download Instagram Reels in HD Quality (1080p). Fast, free, and secure saver for all devices."
                        seoKeywords="Fast • Free • Unlimited • No Watermark • HD Quality"
                        howItWorks={howItWorks}
                    >
                        <SEOContent
                            title="Why Use Our Instagram Reels Downloader?"
                            content={
                                <>
                                    <p>
                                        Instagram Reels are one of the most popular ways to share short, engaging videos. However, Instagram
                                        doesn&apos;t provide a built-in button to download these videos directly to your device for offline viewing.
                                        That&apos;s where our <strong>Instagram Reels Downloader</strong> comes in. We provide a simple, secure,
                                        and efficient solution to save your favorite content.
                                    </p>
                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mt-6">Top Features</h3>
                                    <ul className="list-disc pl-5 space-y-2 mt-4">
                                        <li><strong>High Definition (HD) Quality:</strong> We fetch the best available quality from Instagram servers, ensuring crisp playback.</li>
                                        <li><strong>No Watermarks:</strong> Unlike other tools, we don&apos;t stamp our logo on your videos. You get the clean, original file.</li>
                                        <li><strong>No Login Required:</strong> Keep your account safe. We never ask for your Instagram password or personal details.</li>
                                        <li><strong>Fast & Unlimited:</strong> Our servers are optimized for speed. Download as many reels as you want, completely free.</li>
                                    </ul>

                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mt-8">How to Copy a Reel Link?</h3>
                                    <p>
                                        It&apos;s easy! Just open the Reel on your app, tap the &quot;Share&quot; (paper plane) icon or the three dots menu, and select
                                        <strong>&quot;Copy Link&quot;</strong>. Then come back here and paste it to start your download.
                                    </p>
                                </>
                            }
                        />
                    </ContentDownloader>
                </div>

                <div id="frequently-asked" className="container mx-auto px-4 flex justify-center pb-12 scroll-mt-20">
                    <FAQSchema faqs={faqs} />
                </div>
            </div>
            <Footer />
        </>
    );
}

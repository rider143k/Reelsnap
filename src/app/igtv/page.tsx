import { ContentDownloader } from "@/components/content-downloader";

import { FAQSchema } from "@/components/seo/faq-schema";
import { SEOContent } from "@/components/seo/seo-content";
import { Header } from "@/app/(home)/_components/header";
import { Footer } from "@/app/(home)/_components/footer";
import { TabNavigation } from "@/components/tab-navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Instagram IGTV Downloader - Save Long Videos | HD MP4",
    description: "Download Instagram IGTV videos in HD quality. Save long-form videos to your device for offline viewing. Free, fast, and no registration.",
    keywords: "igtv downloader, instagram video download, download igtv, save igtv video, instagram long video saver, igtv to mp4",
    alternates: {
        canonical: "/igtv",
    },
};

export default function IGTVPage() {
    const howItWorks = [
        "Go to the IGTV video on Instagram.",
        "Tap the three dots and select 'Copy Link'.",
        "Paste the link into the box above.",
        "Click 'Download' to process the video.",
        "Save the full-length video to your device."
    ];

    const faqs = [
        {
            question: "Is there a length limit for IGTV downloads?",
            answer: "Generally, no with our tool. You can download IGTV videos of any duration, whether they are 1 minute or 1 hour long, as long as the file size is within browser handling limits."
        },
        {
            question: "Does it work with Reels?",
            answer: "Yes, since Instagram merged IGTV and Feed videos into 'Video', our tool supports all video types, including Reels, IGTV, and standard posts."
        },
        {
            question: "Is it free?",
            answer: "Yes, completely free. You can download as many videos as you like."
        },
        {
            question: "Do you add watermarks to the downloaded videos?",
            answer: "No, we do not. The videos are saved exactly as they are on Instagram servers."
        }
    ];

    return (
        <>
            <Header />
            <div className="flex min-h-screen flex-col bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
                <TabNavigation />
                <div className="flex flex-1 flex-col items-center px-4 py-6 sm:py-8 md:py-12">
                    <ContentDownloader
                        contentType="igtv"
                        title="Instagram IGTV Downloader"
                        description="Download long-form IGTV videos from Instagram in HD. Watch your favorite content offline."
                        seoKeywords="Long Video Support • HD Quality • Fast Servers"
                        howItWorks={howItWorks}
                    >
                        <SEOContent
                            title="Save Long-Form IGTV Videos"
                            content={
                                <>
                                    <p>
                                        IGTV (now simply &apos;Instagram Video&apos;) is where creators share deeper, longer content. From tutorials to interviews,
                                        these videos are great to watch. But you can&apos;t always rely on having an internet connection. Our <strong>IGTV Downloader</strong> lets
                                        you save these videos to watch offline, anytime, anywhere.
                                    </p>

                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mt-6">Why Download IGTV?</h3>
                                    <p>
                                        Streaming long videos consumes a lot of mobile data. By downloading them over WiFi, you can save your data plan and
                                        enjoy buffer-free playback later. It&apos;s also great for archiving content from your favorite creators in case it gets deleted.
                                    </p>

                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mt-8">Works for All Video Types</h3>
                                    <p>
                                        Instagram has unified its video formats. Whether it was originally uploaded as IGTV, a Feed Video, or a Reel, our
                                        smart downloader detects the format and provides you with the highest quality MP4 file available.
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

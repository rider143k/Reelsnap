import { ContentDownloader } from "@/components/content-downloader";

import { FAQSchema } from "@/components/seo/faq-schema";
import { SEOContent } from "@/components/seo/seo-content";
import { Header } from "@/app/(home)/_components/header";
import { Footer } from "@/app/(home)/_components/footer";
import { TabNavigation } from "@/components/tab-navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Instagram Photo Downloader - Save Instagram Photos | 4K Quality",
    description: "Download high-quality Instagram photos in original resolution (JPG/PNG). Save image posts, profile pictures, and carousels. Free and secure.",
    keywords: "instagram photo downloader, download instagram photos, save instagram picture, instagram image saver, ig photo download, high quality instagram photos",
    alternates: {
        canonical: "/photo",
    },
};

export default function PhotoPage() {
    const howItWorks = [
        "Find the Instagram photo or carousel you wish to save.",
        "Copy the link from the post options (User > 'Copy Link').",
        "Paste the URL into our tool and tap 'Find Media'.",
        "Preview the image(s) and click 'Download' to save to your device.",
        "Enjoy your high-resolution photos."
    ];

    const faqs = [
        {
            question: "Is the photo quality reduced?",
            answer: "No. We fetch the maximum resolution available on Instagram's servers (often 1080x1080 or higher). You get the original quality file."
        },
        {
            question: "Can I download multiple photos from a carousel?",
            answer: "Yes! Our tool supports carousel posts. If you paste a link to a post with multiple images, we will list all of them so you can download them individually or all at once."
        },
        {
            question: "Can I download profile pictures?",
            answer: "For profile pictures, it's best to use the profile URL. However, copying a link to a specific post is the most reliable way to get high-quality content."
        },
        {
            question: "Is it safe to use?",
            answer: "Yes, our tool is completely safe. We do not require any login, so your account details remain secure. We also do not track your download history."
        }
    ];

    return (
        <>
            <Header />
            <div className="flex min-h-screen flex-col bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
                <TabNavigation />
                <div className="flex flex-1 flex-col items-center px-4 py-6 sm:py-8 md:py-12">
                    <ContentDownloader
                        contentType="photo"
                        title="Instagram Photo Downloader"
                        description="Download Instagram Photos in original high quality. Save single posts or entire carousels instantly."
                        seoKeywords="Original Quality • Carousels Supported • Instant Save"
                        howItWorks={howItWorks}
                    >
                        <SEOContent
                            title="Download Instagram Photos in Full HD"
                            content={
                                <>
                                    <p>
                                        Instagram is a visual platform, filled with stunning photography. But when you want to save a photo to your phone or PC,
                                        screenshots often result in blurry, low-quality images. Our <strong>Instagram Photo Downloader</strong> helps you save
                                        images in their original, crystal-clear quality.
                                    </p>
                                    <p>
                                        Whether it&apos;s a breathtaking travel shot, a meme, or a design inspiration, you can keep it forever with just a few clicks.
                                    </p>

                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mt-6">Why not just screenshot?</h3>
                                    <p>
                                        Taking a screenshot captures your entire screen, including phone icons, notifications, and Instagram overlays. It also
                                        significantly reduces the resolution. Our downloader extracts the <strong>source image file</strong> directly from Instagram,
                                        giving you a clean, high-resolution JPG that is perfect for reposting or wallpaper.
                                    </p>

                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mt-8">Features</h3>
                                    <ul className="list-disc pl-5 space-y-2 mt-4">
                                        <li><strong>Carousel Support:</strong> Download all photos from a multi-image post in one go.</li>
                                        <li><strong>Original Resolution:</strong> Get the same quality uploaded by the creator.</li>
                                        <li><strong>Cross-Platform:</strong> Works on iPhone, Android, iPad, Tablet, Mac, and Windows PC.</li>
                                    </ul>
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

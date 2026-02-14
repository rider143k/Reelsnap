import { ContentDownloader } from "@/components/content-downloader";

import { FAQSchema } from "@/components/seo/faq-schema";
import { SEOContent } from "@/components/seo/seo-content";
import { Header } from "@/app/(home)/_components/header";
import { Footer } from "@/app/(home)/_components/footer";
import { TabNavigation } from "@/components/tab-navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Instagram Story Downloader - Save Stories Anonymously | 1080p",
    description: "View and download Instagram Stories anonymously. Save photos and videos from IG stories before they disappear. Free, fast, and secure story saver.",
    keywords: "instagram story downloader, story saver, download instagram stories, save ig story, anonymous story viewer, download story video",
    alternates: {
        canonical: "/story",
    },
};

export default function StoryPage() {
    const howItWorks = [
        "Open the Instagram app and find the user whose story you want to save.",
        "Copy the link to the Story, or copy the user's profile URL.",
        "Paste the link into the input box above.",
        "Click 'Download' to view available stories.",
        "Select the photo or video you want and save it to your device."
    ];

    const faqs = [
        {
            question: "Can I download Instagram Stories anonymously?",
            answer: "Yes! When you use our downloader, the user does not get notified. You can save their stories without your name appearing in their 'Seen' list."
        },
        {
            question: "Why can't I download a specific story?",
            answer: "This usually happens if the account is <strong>Private</strong>. Our tool can only access stories from public profiles. Also, protect access for 'Close Friends' stories is not supported."
        },
        {
            question: "Can I download stories after 24 hours?",
            answer: "No, once a story expires (after 24 hours) and is removed from Instagram, it cannot be downloaded unless the user has added it to their 'Highlights'."
        },
        {
            question: "How do I save stories with music?",
            answer: "Our tool downloads the video file exactly as it is on Instagram servers. If the story has music, the downloaded video will have sound."
        }
    ];

    return (
        <>
            <Header />
            <div className="flex min-h-screen flex-col bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
                <TabNavigation />
                <div className="flex flex-1 flex-col items-center px-4 py-6 sm:py-8 md:py-12">
                    <ContentDownloader
                        contentType="story"
                        title="Instagram Story Downloader"
                        description="Download and save Instagram Stories anonymously. Keep memories forever before they disappear."
                        seoKeywords="Anonymous • Fast • HD Quality • Video & Photo Support"
                        howItWorks={howItWorks}
                    >
                        <SEOContent
                            title="Save Instagram Stories Forever"
                            content={
                                <>
                                    <p>
                                        Instagram Stories are fleeting—they vanish after 24 hours. While this makes them spontaneous and fun, it&apos;s frustrating
                                        when you want to keep a memory or a funny video for later. The <strong>ReelSnap Story Downloader</strong> solves this problem.
                                    </p>
                                    <p>
                                        Our tool allows you to save both <strong>Photos</strong> and <strong>Videos</strong> from any public Instagram story directly
                                        to your phone or computer.
                                    </p>

                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mt-6">Why Use a Story Saver?</h3>
                                    <ul className="list-disc pl-5 space-y-2 mt-4">
                                        <li><strong>Archive Memories:</strong> Save photos of friends or events that you were tagged in.</li>
                                        <li><strong>Watch Offline:</strong> Download video stories to watch later without using data.</li>
                                        <li><strong>Anonymous Viewing:</strong> Using our tool acts as a proxy, so you can view content without logging in or alerting the user.</li>
                                    </ul>

                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mt-8">Important Note on Private Accounts</h3>
                                    <p>
                                        Please adhere to Instagram&apos;s privacy policies. We cannot and do not bypass privacy settings. If a user has set their profile to
                                        Private, their stories are locked to their approved followers only, and our public tool cannot access them.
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

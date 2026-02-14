import { Features } from "@/app/(home)/_components/features";
import { Testimonials } from "@/app/(home)/_components/testimonials";
import { Header } from "@/app/(home)/_components/header";
import { Footer } from "@/app/(home)/_components/footer";
import { TabNavigation } from "@/components/tab-navigation";
import { Metadata } from "next";
import { ContentDownloader } from "@/components/content-downloader";
import { FAQSchema } from "@/components/seo/faq-schema";
import { SEOContent } from "@/components/seo/seo-content";
import { CheckCircle2, Music, Film, Image as ImageIcon, History, Tv, Smartphone } from "lucide-react";

export const metadata: Metadata = {
    title: "ReelSnap - Instagram Video Downloader & Reels Saver | MP3 & MP4",
    description: "ReelSnap is the best tool to download Instagram Reels, Videos, Photos, and Audio. Convert video to MP3 and save content in 4K quality for free.",
    keywords: "reelsnap, instagram video downloader, reels downloader, instagram audio downloader, instagram to mp3, save instagram story, ig highlight downloader",
    alternates: {
        canonical: "/video",
    },
};

export default function VideoPage() {
    const howItWorks = [
        "Open the Instagram app.",
        "Play the content (Video, Reel, Story) you want to download.",
        "Click the Share button and select 'Copy Link'.",
        "Paste the copied link into ReelSnap above.",
        "Click 'Download' to save the video or audio to your device."
    ];

    const faqs = [
        {
            question: "What is ReelSnap?",
            answer: "ReelSnap is a comprehensive tool that allows users to save Videos, Reels, Photos, Stories, and Audio from Instagram. It is a free, fast, and secure solution for offline viewing."
        },
        {
            question: "Can I convert Instagram Videos to MP3?",
            answer: "Yes! ReelSnap features an Instagram Audio Downloader. You can easily extract and download just the audio (MP3) from any Instagram video or reel."
        },
        {
            question: "Is it possible to download Highlights?",
            answer: "Absolutely. Our tool supports Instagram Highlight downloading. You can save stories from any public profile's highlights sections to keep them forever."
        },
        {
            question: "Is ReelSnap free to use?",
            answer: "Yes, ReelSnap is 100% free. There are no restrictions on how many videos or photos you can download."
        },
        {
            question: "Does it support 4K downloads?",
            answer: "Yes, if the original content was uploaded in 4K or HD, ReelSnap will provide you with the highest quality download available."
        }
    ];

    return (
        <>
            <Header />
            <div className="flex min-h-screen flex-col bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
                <TabNavigation />

                {/* Main Downloader Tool */}
                <div className="flex flex-1 flex-col items-center px-4 py-8">
                    <ContentDownloader
                        contentType="video"
                        title="Instagram Video Downloader"
                        description="Download Instagram Reels, Videos, Photos & Audio. Fast, Free & 4K Quality."
                        seoKeywords="Reels • Audio • Video • Photo • Story • IGTV"
                        howItWorks={howItWorks}
                    >
                    </ContentDownloader>
                </div>

                {/* Rich SEO Content Section */}
                <div className="container max-w-5xl mx-auto px-4 pb-12">
                    <SEOContent
                        title="Features of ReelSnap"
                        content={
                            <div className="space-y-12">
                                {/* Intro */}
                                <div className="text-center md:text-left">
                                    <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                                        <strong>ReelSnap</strong> is the best tool featured with lots of amenities for users, allowing everyone to save their favorite content from Instagram.
                                        It is possible to convert <strong>Instagram video to MP3</strong> in one click. Besides that, if you want to download any videos, reels, or photos, then it is an amazing website for you.
                                        Below, we have detailed how ReelSnap helps you save any content from Instagram.
                                    </p>
                                </div>

                                {/* Feature Sections */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Audio Downloader */}
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 bg-pink-100 dark:bg-pink-900 rounded-lg text-pink-600 dark:text-pink-300">
                                                <Music className="h-6 w-6" />
                                            </div>
                                            <h3 className="text-xl font-bold">Instagram Audio Downloader</h3>
                                        </div>
                                        <p className="text-muted-foreground">
                                            It is possible to enjoy videos on Instagram, including Audio and also offers you download them on your devices. The <strong>Instagram Audio Downloader</strong> in ReelSnap provides you a scheme to
                                            convert video to MP3 where you can get the songs in Audio files. In addition, it helps you to only download music whether it is video included.
                                            No doubt that without any conflict, users can save their desired audio from Instagram to watch in offline mode. In addition, the tool is mainly created for Instagram reels Audio download.
                                        </p>
                                    </div>

                                    {/* Reels Downloader */}
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg text-blue-600 dark:text-blue-300">
                                                <Smartphone className="h-6 w-6" />
                                            </div>
                                            <h3 className="text-xl font-bold">Instagram Reels Downloader</h3>
                                        </div>
                                        <p className="text-muted-foreground">
                                            The website is fine to download any types of reels from Instagram and no restrictions are there to save the content. A user can easily watch the reels in Instagram but
                                            the main thing is to download it to watch in offline mode. <strong>ReelSnap</strong> is a perfect way to save all the reels from Instagram in one click.
                                            There is no conflict to use the tool, you just have to copy their reel link and paste it in the input box. That will help you to get Instagram reels and download 4k quality.
                                        </p>
                                    </div>

                                    {/* Video Downloader */}
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg text-purple-600 dark:text-purple-300">
                                                <Film className="h-6 w-6" />
                                            </div>
                                            <h3 className="text-xl font-bold">Instagram Video Downloader</h3>
                                        </div>
                                        <p className="text-muted-foreground">
                                            Besides it, the tool has facilities for downloading videos from Instagram in the <strong>Instagram Video Downloader</strong> section and is also possible to get it easily.
                                            If you like a video or want to save it on your device then Instagram video downloader has a chance to save it for you in a short time.
                                            In addition, it allows you to download Instagram videos for 4k. By pasting the video link, you can easily get any video from the Instagram account.
                                        </p>
                                    </div>

                                    {/* Photo Downloader */}
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg text-yellow-600 dark:text-yellow-300">
                                                <ImageIcon className="h-6 w-6" />
                                            </div>
                                            <h3 className="text-xl font-bold">Instagram Photo Downloader</h3>
                                        </div>
                                        <p className="text-muted-foreground">
                                            It is confirmed that all types of videos and reels are downloaded in ReelSnap but is it possible to save photos here? Yes, the tool allows you to save the photos from your Instagram account by which you can see the picture in your gallery or album.
                                            In the section, everyone can easily save the pictures that&apos;s already posted on Instagram and the photo must be downloaded at original quality.
                                        </p>
                                    </div>

                                    {/* Story Downloader */}
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg text-orange-600 dark:text-orange-300">
                                                <History className="h-6 w-6" />
                                            </div>
                                            <h3 className="text-xl font-bold">Instagram Story Downloader</h3>
                                        </div>
                                        <p className="text-muted-foreground">
                                            In Instagram, it allows you to upload stories in the IG account and is also possible to see them as a viewer. Sometimes, a user wants to save the stories on their devices and the tool allows you to do this in a few moments.
                                            From Instagram, you have to copy their story link and paste it in the input box of the website.
                                        </p>
                                    </div>

                                    {/* Highlight & IGTV */}
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg text-red-600 dark:text-red-300">
                                                <Tv className="h-6 w-6" />
                                            </div>
                                            <h3 className="text-xl font-bold">Instagram Highlight & IGTV</h3>
                                        </div>
                                        <p className="text-muted-foreground">
                                            <strong>Highlights:</strong> After uploading the stories, you are suggested to highlight them and allow you to watch it later, if anyone visits your profile. In the highlight section, you can download any story and allow you to save the content. The benefit is that you can see the content in offline mode.<br /><br />
                                            <strong>IGTV:</strong> Instagram allows everyone to upload shorts in their account and the feature is available to upload long or lengthy videos. The tool allows you to download the video from the IGTV downloader and is possible to watch on the devices in offline mode. As a result, you can enjoy that content at any time without internet connection.
                                        </p>
                                    </div>
                                </div>

                                {/* Methods */}
                                <div className="bg-gray-50 dark:bg-gray-800/50 p-8 rounded-2xl">
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                                        Methods to Download Instagram Content
                                    </h3>
                                    <ul className="space-y-4">
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-700 dark:text-gray-300">Open the <strong>Instagram app</strong>.</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-700 dark:text-gray-300">Play the content that you want to download.</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-700 dark:text-gray-300">Click the <strong>share button</strong> to get a link.</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-700 dark:text-gray-300">Select the <strong>&quot;Copy Link&quot;</strong> option and copy the link of that content.</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-700 dark:text-gray-300">Paste the copied link in the input box of <strong>ReelSnap</strong>.</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-700 dark:text-gray-300">If you want to extract audio, click the “Download Audio” button. To download reels or video, click the “Download Video” button.</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-700 dark:text-gray-300">By one click, the audio or video will be saved on your device.</span>
                                        </li>
                                    </ul>
                                </div>

                                {/* Conclusion */}
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Conclusion</h3>
                                    <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                                        From the aforementioned article, it is concluded that Instagram is a user-friendly application that provides videos in both short and long form.
                                        In addition, there are a number of contents available for entertainment, and users enjoy them on the platform. Instagram offers many opportunities to download videos, photos, reels, and stories to your devices for offline viewing.
                                        <strong>ReelSnap</strong> is a convenient tool to get any type of content from Instagram, and all the information about the tool is explained above. Thank you.
                                    </p>
                                </div>

                                {/* Disclaimer */}
                                <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800">
                                    <h4 className="font-bold text-blue-800 dark:text-blue-300 mb-2">Disclaimer</h4>
                                    <p className="text-sm text-blue-600 dark:text-blue-400">
                                        The website is mainly designed to download Instagram contents like reels, videos, photos and stories etc. There is no intention to promote any content or application,
                                        it is mainly created to get Instagram content in your devices. It offers you audio download from the IG videos that you don&apos;t use, either it is copyrighted.
                                        We don&apos;t suggest to download content from private accounts, ReelSnap follows all the policy of Instagram and no problem are found here, while using the tool.
                                        It says not to use copyrighted audio or content to reupload in your account. You are only accessed it for personal uses.
                                    </p>
                                </div>
                            </div>
                        }
                    />
                </div>

                {/* Features & Testimonials */}
                <Features />
                <Testimonials />

                {/* FAQ Section at the BOTTOM */}
                <div id="frequently-asked" className="container mx-auto px-4 flex justify-center pb-12 scroll-mt-20">
                    <FAQSchema faqs={faqs} />
                </div>

            </div>
            <Footer />
        </>
    );
}

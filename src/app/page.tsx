import { getHomePageData } from "@/lib/api";
import Hero from "@/components/sections/Hero";
import WhyScaler from "@/components/sections/WhyScaler";
import Programs from "@/components/sections/Programs";
import Stories from "@/components/sections/Stories";
import HowItWorks from "@/components/sections/HowItWorks";
import Stats from "@/components/sections/Stats";
import Podcast from "@/components/sections/Podcast";
import Blog from "@/components/sections/Blog";
import News from "@/components/sections/News";
import CtaBanner from "@/components/sections/CtaBanner";
import CallbackSection from "@/components/sections/CallbackSection";

export default async function HomePage() {
  const data = await getHomePageData();

  return (
    <>
      <Hero programs={data.programs} />
      <WhyScaler features={data.features} />
      <Programs programs={data.programs} />
      <Stories stories={data.stories} />
      <HowItWorks steps={data.howItWorks} />
      <Stats stats={data.stats} />
      <Podcast podcasts={data.podcasts} />
      <Blog posts={data.blogPosts} />
      <News items={data.news} />
      <CtaBanner />
      <CallbackSection />
    </>
  );
}

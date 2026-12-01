import AmbientBackground from "@/components/AmbientBackground";
import ThemeCord from "@/components/ThemeCord";
import SkillNotebook from "@/components/SkillNotebook";
import HeroAvatar from "@/components/HeroAvatar";
import MagicDoors from "@/components/MagicDoors";
import TimeStory from "@/components/TimeStory";
import ContactCta from "@/components/ContactCta";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col text-neutral-900 dark:text-neutral-100 transition-colors duration-500 overflow-x-hidden">
      <AmbientBackground />

      <main className="relative z-10 flex-1">
        <ThemeCord />

        {/* Full-Width Hero Section with Bottom-Left & Bottom-Right Rounded Corners */}
        <section className="w-full rounded-b-[28px] bg-gradient-to-b from-[#f8f7f4]/90 via-[#f0ede6]/90 to-[#e6e1d7]/90 dark:from-[#282523]/90 dark:via-[#1c1a18]/90 dark:to-[#131211]/90 border-b border-neutral-300/80 dark:border-white/10 shadow-[0_22px_55px_rgba(0,0,0,0.14)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.6)] backdrop-blur-md pt-2 sm:pt-3 pb-0 transition-colors duration-500 overflow-hidden">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
              <div className="md:col-span-6 self-center py-8 sm:py-10">
                <p className="text-xs uppercase tracking-widest opacity-60 mb-3">
                  WordPress &amp; Web Creator
                </p>
                <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-tight">
                  Hi, I&apos;m Javeria.
                </h1>
                <p className="text-2xl sm:text-4xl font-semibold opacity-75 mt-2">
                  I am a
                </p>

                <SkillNotebook />

                <div className="mt-8 flex items-center gap-5">
                  <a
                    href="#contact"
                    className="px-5 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-sm font-medium hover:opacity-90 transition"
                  >
                    Hire me →
                  </a>
                  <a
                    href="#doors"
                    className="text-sm underline underline-offset-4 opacity-80 hover:opacity-100"
                  >
                    See my work
                  </a>
                </div>
              </div>

              <div className="md:col-span-6 flex justify-center md:justify-start md:-ml-4 items-start self-stretch">
                <HeroAvatar />
              </div>
            </div>
          </div>
        </section>

        <div className="px-6">
          <MagicDoors />
          <TimeStory />
          <ContactCta />
        </div>
      </main>
    </div>
  );
}
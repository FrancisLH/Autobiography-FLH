import Image from "next/image";

const chapters = [
  {
    period: "Education & Law",
    title: "Rhode Island College & Northeastern University School of Law",
    description:
      "Earned a bachelor's degree in Spanish from Rhode Island College and a Juris Doctor from Northeastern University School of Law in 1995, before being admitted to the Massachusetts Bar in 1996.",
  },
  {
    period: "Interdisciplinary Pursuits",
    title: "Psychology, Education, Language & Culture",
    description:
      "A lifelong student of human behavior and culture whose professional and personal interests extend well beyond the practice of law—encompassing psychology, education, language, and international culture.",
  },
  {
    period: "Vietnam & Community",
    title: "Co-founder, Hanoi Lucky Chess Club",
    description:
      "A frequent visitor to Vietnam and co-founder of the Hanoi Lucky Chess Club, promoting chess as a means of learning, friendship, and communication across cultural and linguistic boundaries.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        {/* Hero / Profile Header */}
        <section className="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
          <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-2xl border border-zinc-200 shadow-sm dark:border-zinc-800">
            <Image
              src="/images/profile.jpg"
              alt="Francis Lloyd Holland"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
            <p className="text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              Biography
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Francis Lloyd Holland
            </h1>
            <p className="mt-2 text-sm font-medium text-zinc-600 dark:text-zinc-300">
              American Attorney · Educator · Chess Enthusiast
            </p>
            <p className="mt-3 max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
              Hello, Finn and Francis! A life dedicated to intellectual
              curiosity, independent thought, education, and meaningful
              connections across cultures.
            </p>
          </div>
        </section>

        {/* About */}
        <section className="mt-14 border-t border-zinc-200 pt-10 dark:border-zinc-800">
          <h2 className="text-xl font-semibold tracking-tight">About</h2>
          <p className="mt-4 leading-7 text-zinc-600 dark:text-zinc-400">
            Francis Lloyd Holland is an American attorney, educator, chess
            enthusiast, and lifelong student of human behavior and culture. A
            graduate of Rhode Island College, where he earned his
            bachelor&apos;s degree in Spanish, and Northeastern University
            School of Law, where he received his Juris Doctor in 1995, he was
            admitted to the Massachusetts Bar in 1996.
          </p>
          <p className="mt-4 leading-7 text-zinc-600 dark:text-zinc-400">
            His professional and personal interests have extended well beyond
            the practice of law, encompassing psychology, education, language,
            international culture, and the intellectual challenges of chess. A
            frequent visitor to Vietnam, he is a co-founder of the Hanoi Lucky
            Chess Club, where he promotes chess as a means of learning,
            friendship, and communication across cultural and linguistic
            boundaries. His life reflects a continuing commitment to
            intellectual curiosity, independent thought, education, and the
            pursuit of meaningful connections with people from different
            backgrounds.
          </p>
        </section>

        {/* Biography Chapters */}
        <section className="mt-12 border-t border-zinc-200 pt-10 dark:border-zinc-800">
          <h2 className="text-xl font-semibold tracking-tight">Highlights</h2>
          <div className="mt-6 space-y-6">
            {chapters.map((chapter) => (
              <article
                key={chapter.title}
                className="rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {chapter.period}
                </span>
                <h3 className="mt-1 text-lg font-semibold">{chapter.title}</h3>
                <p className="mt-2 leading-7 text-zinc-600 dark:text-zinc-400">
                  {chapter.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 border-t border-zinc-200 pt-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          Francis Lloyd Holland · Built with Next.js
        </footer>
      </main>
    </div>
  );
}

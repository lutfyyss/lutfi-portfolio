import Image from "next/image";

export default function Home() {
  const projects = [
    
    {
      title: "KidSentinel: IoT-Based School Bullying Detection System",
      tag: "Final Year Project",
      desc: "An IoT system that helps schools detect and respond to bullying incidents. An ESP32 device with a microphone, GPS module, SD card storage and an emergency button sends alerts to teachers and parents through an Android app. User acceptance testing (N=12) gave a mean score of 4.60/5.00.",
      tools: ["ESP32", "Firebase", "Kotlin", "Jetpack Compose"],
    },
    {
      title: "E-Resource Access Dashboard",
      tag: "Power BI",
      desc: "Built dashboards analysing e-resource access and award data for a university library. Cleaned and structured the data, then designed visuals that let staff compare usage by resource and spot trends quickly.",
      tools: ["Power BI", "Excel", "SQL"],
    },
  ];

  const skills = {
    "Data and BI": ["Power BI", "Tableau", "SQL", "Excel"],
    Development: ["Kotlin", "Firebase", "ESP32 / Arduino"],
  };

    const experience = [
    {
      role: "Data Analyst Assistant",
      org: "Perpustakaan Tun Seri Lanang (PTSL), Universiti Kebangsaan Malaysia",
      period: "Aug – Sep 2026",
      points: [
        "Built Power BI dashboards analysing e-resource access and usage by resource, user category and faculty.",
        "Combined and cleaned publication reports (over 42,000 records, 2023–2025) to show publication counts per faculty.",
        "Grouped user categories into main groups with a detailed second layer, and reconciled raw-data totals against dashboard totals.",
        "Revised dashboard pages based on staff feedback to make them clearer and easier to compare.",
      ],
      images: [
        { src: "/ptsl-1.png", alt: "E-resource access dashboard" },
        { src: "/ptsl-2.png", alt: "Publications by faculty dashboard" },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-3xl px-6 py-16">
             {/* Hero */}
        <section className="mb-16 flex flex-col-reverse items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-sky-400">Portfolio</p>
            <h1 className="mt-2 text-4xl font-bold">Lutfi</h1>
            <p className="mt-4 text-slate-300 leading-relaxed">
              Final-year Information Technology student at Universiti Kebangsaan
              Malaysia (UKM), Faculty of Information Science and Technology
              (FTSM). I'm interested in data science and turning raw data into
              clear dashboards and insights. I work with Power BI, SQL, Excel
              and Tableau, and I also build IoT and mobile applications.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://github.com/lutfyyss"
                className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-sky-400"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/lutfihadii/"
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:border-sky-400"
              >
                LinkedIn
              </a>
              <a
                href="/resume.pdf"
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:border-sky-400"
              >
                Resume
              </a>
            </div>
          </div>
          <Image
            src="/profile.jpeg"
            alt="Lutfi"
            width={192}
            height={192}
            priority
            className="h-40 w-40 shrink-0 rounded-full border-2 border-slate-700 object-cover sm:h-48 sm:w-48"
          />
        </section>

        {/* Projects */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-semibold">Projects</h2>
          <div className="space-y-6">
            {projects.map((p) => (
              <article
                key={p.title}
                className="rounded-xl border border-slate-800 bg-slate-900 p-6"
              >
                <span className="text-xs text-sky-400">{p.tag}</span>
                <h3 className="mt-1 text-lg font-semibold">{p.title}</h3>
                <p className="mt-3 text-slate-300 leading-relaxed">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>


                {/* Experience */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-semibold">Experience</h2>
          {experience.map((e) => (
            <article
              key={e.role}
              className="rounded-xl border border-slate-800 bg-slate-900 p-6"
            >
              <span className="text-xs text-sky-400">{e.period}</span>
              <h3 className="mt-1 text-lg font-semibold">{e.role}</h3>
              <p className="text-sm text-slate-400">{e.org}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {e.images.map((img) => (
                  <Image
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    width={1200}
                    height={700}
                    className="h-auto w-full rounded-lg border border-slate-800"
                  />
                ))}
              </div>
            </article>
          ))}
        </section>

        {/* Skills */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-semibold">Skills</h2>
          <div className="space-y-4">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <h3 className="mb-2 text-sm text-slate-400">{group}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-slate-700 px-3 py-1 text-sm"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section>
          <h2 className="mb-4 text-2xl font-semibold">Contact</h2>
          <p className="text-slate-300">
            Email:{" "}
            <a
              href="mailto:lutfyhadi2@gmail.com"
              className="text-sky-400 hover:underline"
            >
              lutfyhadi2@gmail.com
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}
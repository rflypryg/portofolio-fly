import Image from "next/image";

export default function Home() {
  // Data fiktif untuk portofolio, silakan ganti sesuai profil data dirimu sendiri
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Membangun toko online responsif menggunakan Next.js, Tailwind CSS, dan integrasi payment gateway.",
      link: "#",
    },
    {
      title: "Project Management Tool",
      description: "Aplikasi manajemen tugas tim dengan fitur real-time update dan papan Kanban.",
      link: "#",
    },
    {
      title: "Personal Blog",
      description: "Blog minimalis dengan performa tinggi yang dioptimalkan untuk SEO menggunakan Markdown.",
      link: "#",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 font-sans dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors">
      
      {/* Kontainer Utama */}
      <main className="flex-1 w-full max-w-3xl mx-auto py-20 px-6 sm:px-16 flex flex-col gap-16">
        
        {/* Bagian Hero / Profil */}
        <section className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
          {/* Avatar / Foto Profil */}
          <div className="relative w-24 h-24 rounded-full overflow-hidden bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-2xl font-bold border border-zinc-200 dark:border-zinc-700 shrink-0">
            {/* 
              Jika kamu punya foto profil, hapus baris SPAN di bawah dan aktifkan komponen Image ini:
              <Image src="/foto-kamu.jpg" alt="Foto Profil" fill className="object-cover" />
            */}
            <span>JD</span>
          </div>

          {/* Deskripsi Diri */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">John Doe</h1>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 font-medium mt-1">Full-Stack Web Developer</p>
            </div>
            <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400 max-w-md">
              Halo! Saya seorang developer yang hobi membangun aplikasi web yang cepat, bersih, dan mudah digunakan. Berfokus pada ekosistem React, Next.js, dan Tailwind CSS.
            </p>
          </div>
        </section>

        <hr className="border-zinc-200 dark:border-zinc-800" />

        {/* Bagian Daftar Proyek */}
        <section className="flex flex-col gap-6">
          <h2 className="text-xl font-semibold tracking-tight">Proyek Pilihan</h2>
          <div className="grid grid-cols-1 gap-4">
            {projects.map((project, index) => (
              <a
                key={index}
                href={project.link}
                className="group flex flex-col gap-2 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all duration-200"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-xs text-zinc-400 group-hover:translate-x-1 transition-transform">
                    &rarr;
                  </span>
                </div>
                <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {project.description}
                </p>
              </a>
            ))}
          </div>
        </section>

        <hr className="border-zinc-200 dark:border-zinc-800" />

        {/* Bagian Kontak / Media Sosial */}
        <section className="flex flex-col gap-6 items-center sm:items-start">
          <h2 className="text-xl font-semibold tracking-tight">Mari Terhubung</h2>
          <div className="flex flex-wrap gap-4 text-sm font-medium">
            <a
              className="flex h-10 items-center justify-center rounded-full bg-zinc-900 px-5 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 transition-colors"
              href="mailto:emailmu@domain.com"
            >
              Hubungi Saya
            </a>
            <a
              className="flex h-10 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800 px-5 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="flex h-10 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800 px-5 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </section>

      </main>

      {/* Footer Ringan */}
      <footer className="py-8 text-center text-xs text-zinc-400 dark:text-zinc-600">
        &copy; {new Date().getFullYear()} John Doe. Dibuat dengan Next.js.
      </footer>
    </div>
  );
}
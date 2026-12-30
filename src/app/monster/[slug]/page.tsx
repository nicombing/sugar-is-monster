import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { SUGAR_MONSTERS, getMonsterBySlug } from "@/data/monsters";
import { SHORT_EPISODES } from "@/data/episodes";
import { BRAND_META } from "@/data/guidelines";
import { MonsterDossierInteractive } from "@/components/monsters/MonsterDossierInteractive";
import { ShortsCard } from "@/components/episodes/ShortsCard";

interface MonsterPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SUGAR_MONSTERS.map((monster) => ({ slug: monster.slug }));
}

export async function generateMetadata({ params }: MonsterPageProps): Promise<Metadata> {
  const { slug } = await params;
  const monster = getMonsterBySlug(slug);
  if (!monster) {
    return { title: "Monster Tidak Ditemukan" };
  }

  const normal = monster.sweetness.normal;
  const title = `${monster.number} ${monster.monsterName} — Gula di ${monster.drinkName}`;
  const description = `Estimasi gula tambahan dalam ${monster.servingSize} ${monster.drinkName}: ±${normal.gramsMin}–${normal.gramsMax} g (≈ ${normal.teaspoonsMin}–${normal.teaspoonsMax} sendok teh). Bongkar trik menyamar & jurus tukar pintarnya di ${BRAND_META.name}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      locale: "id_ID",
      type: "article",
    },
  };
}

export default async function MonsterDetailPage({ params }: MonsterPageProps) {
  const { slug } = await params;
  const monster = getMonsterBySlug(slug);

  if (!monster) {
    notFound();
  }

  const relatedEpisode = SHORT_EPISODES.find((ep) => ep.monsterSlug === monster.slug);
  const currentIdx = SUGAR_MONSTERS.findIndex((item) => item.slug === monster.slug);
  const rotatedOthers = [
    ...SUGAR_MONSTERS.slice(currentIdx + 1),
    ...SUGAR_MONSTERS.slice(0, currentIdx),
  ];
  const otherMonsters = rotatedOthers.slice(0, relatedEpisode ? 3 : 4);

  return (
    <div className="bg-[#FAF8F6] py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Breadcrumb / Back Link */}
        <div className="mb-6">
          <Link
            href="/#daftar-monster"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-plum-ink/25 bg-sugar-cream/70 px-3.5 py-2 text-xs font-extrabold text-plum-ink hover:border-plum-ink"
          >
            <ArrowLeft size={16} weight="bold" aria-hidden="true" />
            <span>Kembali ke Daftar Monster</span>
          </Link>
        </div>

        {/* Header */}
        <header className="mb-8 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border-2 border-plum-ink bg-caramel-drip px-3 py-0.5 font-display text-xs font-bold uppercase text-plum-ink">
              Monster {monster.number} · {monster.episodeLabel}
            </span>
            <span className="rounded-full border-2 border-plum-ink/30 bg-sugar-cream px-3 py-0.5 text-xs font-bold text-plum-ink">
              {monster.servingSize}
            </span>
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-plum-ink sm:text-5xl">
            {monster.monsterName}:{" "}
            <span className="text-monster-plum">{monster.drinkName}</span>
          </h1>
        </header>

        {/* Interactive Dossier Section */}
        <MonsterDossierInteractive monster={monster} />

        {/* Related Episode & Other Monsters */}
        <div className="mt-14 grid gap-8 border-t-[3px] border-plum-ink/15 pt-12 lg:grid-cols-12">
          {relatedEpisode && (
            <div className="lg:col-span-4">
              <h2 className="mb-4 font-display text-2xl font-bold text-plum-ink">
                Episode Terkait
              </h2>
              <ShortsCard episode={relatedEpisode} />
            </div>
          )}

          <div className={relatedEpisode ? "lg:col-span-8" : "lg:col-span-12"}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-plum-ink">
                Bongkar Monster Minuman Lainnya
              </h2>
              <Link
                href="/#daftar-monster"
                className="inline-flex items-center gap-1 text-xs font-bold text-monster-plum hover:underline"
              >
                <span>Lihat semua {SUGAR_MONSTERS.length} monster</span>
                <ArrowRight size={13} weight="bold" aria-hidden="true" />
              </Link>
            </div>
            <div className={`grid gap-4 sm:grid-cols-2 ${relatedEpisode ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {otherMonsters.map((item) => (
                <Link
                  key={item.slug}
                  href={`/monster/${item.slug}`}
                  className="sim-card-md sim-tactile-sm group flex flex-col overflow-hidden bg-white"
                >
                  <div className="aspect-square overflow-hidden border-b border-[#E6DFE5]">
                    <img
                      src={item.disguiseImage}
                      alt={item.monsterName}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5">
                    <p className="text-[11px] font-extrabold uppercase text-monster-plum">
                      {item.number} · {item.drinkName}
                    </p>
                    <p className="mt-0.5 font-display text-lg font-bold text-plum-ink">
                      {item.monsterName}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-wrapper-coral-dark">
                      <span>Buka dossier</span>
                      <ArrowRight size={14} weight="bold" aria-hidden="true" />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

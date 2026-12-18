import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export interface ModrinthModStat {
  title: string;
  slug: string;
  downloads: number;
  followers: number;
}

interface ModrinthStatsChartProps {
  compact?: boolean;
}

const curseForgeMods = [
  { title: 'Quick Leaf Decay (Fabric)', slug: 'quick-leaf-decay-fabric', downloads: 1356 },
  { title: 'Bigger Ender Chest', slug: 'bigger-ender-chest', downloads: 388 },
];
const curseForgeDownloads = curseForgeMods.reduce((sum, mod) => sum + mod.downloads, 0);

const FALLBACK_MODS: ModrinthModStat[] = [
  { title: 'Bigger Ender Chest', slug: 'bigger-ender-chest', downloads: 15954, followers: 20 },
  { title: 'Veinminer crouch', slug: 'veinminer-crouch', downloads: 2937, followers: 0 },
  { title: 'F3 ADVANCE', slug: 'f3-advance', downloads: 2071, followers: 8 },
  { title: 'Barrel Extender', slug: 'barrel-extender', downloads: 1230, followers: 4 },
  { title: 'Bigger Shulker Boxes', slug: 'bigger-shulker-boxes', downloads: 942, followers: 2 },
  { title: 'Smart Harvest', slug: 'smart-harvest', downloads: 213, followers: 1 },
];

const parseProjectsPayload = (raw: unknown): ModrinthModStat[] => {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => ({
      title: String(item.title || item.slug || 'Mod'),
      slug: String(item.slug || ''),
      downloads: Number(item.downloads || 0),
      followers: Number(item.followers || 0),
    }))
    .filter((m) => m.slug.length > 0)
    .sort((a, b) => b.downloads - a.downloads);
};

/**
 * Minimalist Modrinth downloads bar chart synced silently with Modrinth v2 REST API.
 */
export const ModrinthStatsChart: React.FC<ModrinthStatsChartProps> = ({ compact = false }) => {
  const [mods, setMods] = useState<ModrinthModStat[]>(FALLBACK_MODS);

  useEffect(() => {
    let cancelled = false;

    const loadModrinthStats = async () => {
      try {
        let parsed: ModrinthModStat[] = [];

        const directRes = await fetch('https://api.modrinth.com/v2/user/antarip/projects');
        if (directRes.ok) {
          parsed = parseProjectsPayload(await directRes.json());
        }

        if (parsed.length === 0) {
          const userRes = await fetch('https://api.modrinth.com/v2/user/antarip');
          if (userRes.ok) {
            const userJson = (await userRes.json()) as { id?: string };
            if (userJson?.id) {
              const idRes = await fetch(
                `https://api.modrinth.com/v2/user/${encodeURIComponent(userJson.id)}/projects`
              );
              if (idRes.ok) {
                parsed = parseProjectsPayload(await idRes.json());
              }
            }
          }
        }

        if (!cancelled && parsed.length > 0) {
          setMods(parsed);
        }
      } catch {
        // Retain verified snapshot silently if network or CORS blocks browser fetch.
      }
    };

    loadModrinthStats();
    return () => {
      cancelled = true;
    };
  }, []);

  const modrinthDownloads = mods.reduce((sum, m) => sum + m.downloads, 0);
  const totalDownloads = modrinthDownloads + curseForgeDownloads;
  const uniqueMods = new Set([...mods, ...curseForgeMods].map(mod => mod.slug));
  const totalFollowers = mods.reduce((sum, m) => sum + m.followers, 0);
  const visibleMods = compact ? mods.slice(0, 5) : mods;
  const maxDownloads = Math.max(1, ...visibleMods.map((m) => m.downloads));

  return (
    <div
      className={`rounded-2xl bg-[#1b191f] border border-white/10 ${
        compact ? 'p-7 sm:p-8 space-y-7 w-full' : 'p-8 sm:p-10 md:p-12 space-y-10'
      }`}
    >
      <h3 className="font-mono-tech text-xs uppercase tracking-widest text-[#c4bed0]">Modrinth + CurseForge</h3>
      <div
        className={`grid grid-cols-3 border-b border-white/5 pb-6 ${
          compact ? 'gap-8 sm:gap-12' : 'gap-10 sm:gap-14'
        }`}
      >
        <div>
          <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#a796bd]">
            Total Downloads
          </span>
          <span
            className={`font-anton tracking-wide text-[#efecf4] block mt-1 ${
              compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-5xl'
            }`}
          >
            {totalDownloads.toLocaleString()}
          </span>
        </div>

        <div>
          <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#a796bd]">
            Published Mods
          </span>
          <span
            className={`font-anton tracking-wide text-[#efecf4] block mt-1 ${
              compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-5xl'
            }`}
          >
            {uniqueMods.size}
          </span>
        </div>

        <div>
          <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#a796bd]">
            Modrinth Followers
          </span>
          <span
            className={`font-anton tracking-wide text-[#efecf4] block mt-1 ${
              compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-5xl'
            }`}
          >
            {totalFollowers.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Horizontal Bar Graph */}
      <div className={compact ? 'space-y-4' : 'space-y-5'}>
        <h3 className="font-mono-tech text-xs uppercase tracking-widest text-[#c4bed0]">
          Modrinth · {modrinthDownloads.toLocaleString()} downloads
        </h3>
        {visibleMods.map((mod, idx) => {
          const barPercent = Math.max(4, (mod.downloads / maxDownloads) * 100);

          return (
            <div key={mod.slug} className="space-y-2">
              <div className="flex items-baseline justify-between gap-4">
                <a
                  href={`https://modrinth.com/mod/${mod.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="font-mono-tech text-xs sm:text-sm text-[#efecf4]/90 hover:text-[#b5a3cd] transition-colors truncate"
                >
                  {mod.title}
                </a>
                <span className="shrink-0 font-mono-tech text-xs text-[#b5a3cd] font-medium">
                  {mod.downloads.toLocaleString()}
                </span>
              </div>

              <div className={`${compact ? 'h-2' : 'h-2.5'} w-full rounded-full bg-[#27232d] overflow-hidden`}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${barPercent}%` }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-full bg-[#9d8cb3]"
                />
              </div>
            </div>
          );
        })}
      </div>

      {!compact && <section className="border-t border-white/10 pt-4 space-y-2 text-sm text-[#efecf4]">
        <h3 className="font-mono-tech text-xs uppercase tracking-widest text-[#c4bed0]">
          <a href="https://www.curseforge.com/members/user_c7whd4p17izwgli5/projects"
            onClick={(event) => event.stopPropagation()} target="_blank" rel="noreferrer" className="hover:underline">
            CurseForge ↗
          </a> · {curseForgeDownloads.toLocaleString()} downloads
        </h3>
        {curseForgeMods.map(({ title, slug, downloads }) => (
          <a key={slug} href={`https://www.curseforge.com/minecraft/mc-mods/${slug}`}
            onClick={(event) => event.stopPropagation()} target="_blank" rel="noreferrer"
            className="flex justify-between gap-3 hover:underline">
            <span>{title}</span>
            <span className="tabular-nums">{downloads.toLocaleString()}</span>
          </a>
        ))}
        <p className="text-xs text-[#c4bed0]">Download snapshot · December 2026</p>
      </section>}
    </div>
  );
};

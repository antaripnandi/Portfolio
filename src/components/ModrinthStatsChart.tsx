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

const FALLBACK_MODS: ModrinthModStat[] = [
  { title: 'Bigger Ender Chest', slug: 'bigger-ender-chest', downloads: 15234, followers: 20 },
  { title: 'Veinminer crouch', slug: 'veinminer-crouch', downloads: 2606, followers: 0 },
  { title: 'F3 ADVANCE', slug: 'f3-advance', downloads: 1849, followers: 8 },
  { title: 'Barrel Extender', slug: 'barrel-extender', downloads: 1147, followers: 4 },
  { title: 'Bigger Shulker Boxes', slug: 'bigger-shulker-boxes', downloads: 654, followers: 2 },
  { title: 'Smart Harvest', slug: 'smart-harvest', downloads: 69, followers: 0 },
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

  const totalDownloads = mods.reduce((sum, m) => sum + m.downloads, 0);
  const totalFollowers = mods.reduce((sum, m) => sum + m.followers, 0);
  const visibleMods = compact ? mods.slice(0, 5) : mods;
  const maxDownloads = Math.max(1, ...visibleMods.map((m) => m.downloads));

  return (
    <div
      className={`rounded-2xl bg-[#1b191f] border border-white/10 ${
        compact ? 'p-7 sm:p-8 space-y-7 w-full' : 'p-8 sm:p-10 md:p-12 space-y-10'
      }`}
    >
      {/* Top KPI Summary */}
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
            {mods.length}
          </span>
        </div>

        <div>
          <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#a796bd]">
            Followers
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
        {visibleMods.map((mod, idx) => {
          const barPercent = Math.max(4, (mod.downloads / maxDownloads) * 100);
          const sharePercent = totalDownloads > 0 ? Math.round((mod.downloads / totalDownloads) * 100) : 0;

          return (
            <div key={mod.slug} className="space-y-2">
              <div className="flex items-baseline justify-between gap-4">
                <a
                  href={`https://modrinth.com/mod/${mod.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="font-mono-tech text-xs sm:text-sm text-[#efecf4]/90 hover:text-[#b5a3cd] transition-colors inline-flex items-center gap-1.5 truncate"
                >
                  <span>{mod.title}</span>
                  <span className="material-symbols-outlined text-xs text-[#a796bd]/80">north_east</span>
                </a>
                <div className="flex items-center gap-3 shrink-0 font-mono-tech text-xs">
                  <span className="text-[#c4bed0]/45 text-[11px]">{sharePercent}%</span>
                  <span className="text-[#b5a3cd] font-medium">
                    {mod.downloads.toLocaleString()}
                  </span>
                </div>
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

      {compact && mods.length > visibleMods.length && (
        <p className="font-mono-tech text-[11px] text-[#c4bed0]/55 pt-1">
          +{mods.length - visibleMods.length} more mod inside case study · Click card for full breakdown
        </p>
      )}
    </div>
  );
};

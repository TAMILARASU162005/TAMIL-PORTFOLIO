import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  BookMarked,
  Users,
  UserPlus,
  Star,
  GitFork,
  ExternalLink,
  AlertCircle,
  Activity,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const GITHUB_USERNAME = 'TAMILARASU162005';
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const GHCHART_URL = `https://ghchart.rshah.org/38bdf8/${GITHUB_USERNAME}`;

function formatShortDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export default function GitHubStatsSection() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [chartFailed, setChartFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHubData() {
      setLoading(true);
      setError(null);
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`,
            {
              signal: controller.signal,
              headers: { Accept: 'application/vnd.github+json' },
            }
          ),
        ]);

        if (!profileRes.ok) {
          throw new Error(
            profileRes.status === 403
              ? 'GitHub API rate limit reached temporarily.'
              : 'Unable to load live GitHub stats right now.'
          );
        }

        const profileData = await profileRes.json();
        setProfile(profileData);

        if (reposRes.ok) {
          const reposData = await reposRes.json();
          if (Array.isArray(reposData)) {
            setRepos(reposData.slice(0, 6));
          }
        }
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Unable to reach GitHub API right now.');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadGitHubData();
    return () => controller.abort();
  }, []);

  const statCards = [
    {
      label: 'Public Repos',
      value: loading ? '...' : profile?.public_repos ?? '—',
      icon: BookMarked,
      accent: 'red',
    },
    {
      label: 'Followers',
      value: loading ? '...' : profile?.followers ?? '—',
      icon: Users,
      accent: 'purple',
    },
    {
      label: 'Following',
      value: loading ? '...' : profile?.following ?? '—',
      icon: UserPlus,
      accent: 'red',
    },
  ];

  return (
    <section id="github" className="relative overflow-x-clip py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="OPEN SOURCE PULSE"
          whiteTitle="GITHUB ACTIVITY &"
          accentTitle="STATS"
          subtitle={`Live public metrics, recent repositories, and contribution graph synced from github.com/${GITHUB_USERNAME}.`}
        />

        {/* Top Stats Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
          {statCards.map((stat, idx) => {
            const Icon = stat.icon;
            const isRed = stat.accent === 'red';
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-panel glass-panel-hover spotlight-card flex items-center justify-between rounded-2xl p-5 sm:p-6"
              >
                <div>
                  <div className="font-mono text-[10px] tracking-[0.2em] text-[#A1A1AA] uppercase">
                    {stat.label}
                  </div>
                  <div className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                    {stat.value}
                  </div>
                </div>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                    isRed
                      ? 'border-[#FF1744]/40 bg-[#FF1744]/10 text-[#FF1744]'
                      : 'border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#8B5CF6]'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Contribution Chart Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="glass-panel mt-6 rounded-2xl p-5 sm:p-6"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-white uppercase">
              <Activity className="h-4 w-4 text-[#FF1744]" />
              <span>Contribution Activity</span>
            </div>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#101014] px-3 py-1.5 font-mono text-[11px] text-white transition-colors hover:border-[#FF1744]/60 hover:bg-[#FF1744]/10"
            >
              <Github className="h-3.5 w-3.5" />
              <span>@{GITHUB_USERNAME}</span>
              <ExternalLink className="h-3 w-3 text-[#A1A1AA]" />
            </a>
          </div>

          {!chartFailed ? (
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#050508] p-3 sm:p-4">
              <img
                src={GHCHART_URL}
                alt={`GitHub contribution graph for ${GITHUB_USERNAME}`}
                loading="lazy"
                onError={() => setChartFailed(true)}
                className="mx-auto min-w-[620px] max-w-full rounded opacity-95"
                style={{ filter: 'invert(0.92) hue-rotate(180deg) brightness(1.05)' }}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#050508] px-4 py-8 text-center">
              <Github className="h-6 w-6 text-[#8B5CF6]" />
              <p className="text-xs text-[#A1A1AA] sm:text-sm">
                Contribution graph preview is temporarily unavailable. Visit GitHub directly to inspect recent commits.
              </p>
            </div>
          )}
        </motion.div>

        {/* API Fallback Notice */}
        {error && (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 p-4 text-xs text-white/90 sm:text-sm">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
            <span>
              {error} You can still browse all repositories directly at{' '}
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#FF1744]"
              >
                github.com/{GITHUB_USERNAME}
              </a>
              .
            </span>
          </div>
        )}

        {/* Recent Repositories Grid */}
        {!loading && repos.length > 0 && (
          <div className="mt-6">
            <div className="mb-3 font-mono text-xs tracking-[0.18em] text-[#A1A1AA] uppercase">
              Recent Public Repositories
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo, idx) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="glass-panel glass-panel-hover spotlight-card flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate font-display text-base font-bold text-white">
                        {repo.name}
                      </h3>
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A1A1AA]" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A1A1AA]">
                      {repo.description || 'Public repository on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3 font-mono text-[10px] text-[#A1A1AA]">
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1.5 text-white/85">
                          <span
                            className={`h-2 w-2 rounded-full ${
                              idx % 2 === 0 ? 'bg-[#FF1744]' : 'bg-[#8B5CF6]'
                            }`}
                          />
                          {repo.language}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3 text-[#FF1744]" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3 text-[#8B5CF6]" />
                        {repo.forks_count}
                      </span>
                    </div>
                    <span>{formatShortDate(repo.updated_at)}</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

import { useQuery } from "@tanstack/react-query";
import fallback from "@/data/github-profile.json";

const OWNER = "rsamwilson2323-cloud";
const FIVE_MINUTES = 300000;

/** Remember the last real numbers GitHub gave, so a rate-limited visit still shows real values, not old defaults. */
const CACHE_PREFIX = "sw-portfolio-live:";
function readCache<T>(key: string): T | undefined {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : undefined;
  } catch {
    return undefined;
  }
}
function writeCache(key: string, value: unknown) {
  try {
    localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(value));
  } catch {
    // storage unavailable: ignore
  }
}
/** True when a real value from an earlier successful visit is being shown. */
export function hasCachedLive(key: string): boolean {
  return readCache(key) !== undefined;
}

/** GET from the public GitHub API with a readable error (rate limit, network, not found). */
async function githubGet(path: string, init?: RequestInit): Promise<Response> {
  let response: Response;
  try {
    response = await fetch(`https://api.github.com${path}`, init);
  } catch {
    throw new Error("Could not reach GitHub (network or blocked request)");
  }
  if (!response.ok) {
    const limited =
      response.status === 403 && response.headers.get("x-ratelimit-remaining") === "0";
    throw new Error(
      limited
        ? "GitHub rate limit reached for this network; it resets within the hour"
        : `GitHub is unavailable (${response.status})`,
    );
  }
  return response;
}

type Profile = typeof fallback;

async function fetchProfile(): Promise<Profile> {
  try {
    const user = (await (await githubGet(`/users/${OWNER}`)).json()) as Profile;
    writeCache("profile", user);
    return user;
  } catch (primary) {
    // GitHub's main limit is used up: rebuild the numbers from sources with separate limits.
    const base = readCache<Profile>("profile") ?? fallback;
    let followers: number | undefined;
    let repos: number | undefined;
    try {
      const r = await fetch(`https://img.shields.io/github/followers/${OWNER}.json`);
      const message = ((await r.json()) as { message?: string }).message ?? "";
      const n = Number.parseFloat(message.replace(/,/g, ""));
      if (Number.isFinite(n)) followers = Math.round(message.toLowerCase().endsWith("k") ? n * 1000 : n);
    } catch {
      // ignore
    }
    try {
      const r = await githubGet(`/search/repositories?q=user:${OWNER}+fork:true&per_page=1`);
      const total = ((await r.json()) as { total_count?: number }).total_count;
      if (typeof total === "number") repos = total;
    } catch {
      // ignore
    }
    if (followers === undefined && repos === undefined) throw primary;
    const merged = {
      ...base,
      ...(followers !== undefined ? { followers } : {}),
      ...(repos !== undefined ? { public_repos: repos } : {}),
    };
    writeCache("profile", merged);
    return merged;
  }
}

export function useGithubProfile() {
  return useQuery({
    queryKey: ["github-profile"],
    queryFn: fetchProfile,
    initialData: () => readCache<Profile>("profile") ?? fallback,
    initialDataUpdatedAt: 0,
    staleTime: 60000,
    refetchInterval: FIVE_MINUTES,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: 2,
  });
}

/** True once real numbers from GitHub have arrived (not the saved fallback). */
export function isLiveQuery(q: { dataUpdatedAt: number; isError: boolean }) {
  return q.dataUpdatedAt > 0 && !q.isError;
}

export function useRepository(repo: string, readme: string) {
  return useQuery({
    queryKey: ["repository-readme", repo],
    queryFn: async () => {
      const response = await githubGet(`/repos/${OWNER}/${repo}/readme`, {
        headers: { Accept: "application/vnd.github.raw+json" },
      });
      return response.text();
    },
    initialData: readme,
    initialDataUpdatedAt: 0,
    staleTime: FIVE_MINUTES,
    retry: 1,
  });
}

type RepoSnapshot = {
  repo: string;
  stars: number;
  forks: number;
  updated: string;
  languages: string[];
};
export type RepoStats = Omit<RepoSnapshot, "repo"> & {
  /** true when these numbers came from GitHub just now, false for the saved snapshot */
  live: boolean;
  /** why live data is unavailable, if it is */
  error?: string;
};

type Core = { stars: number; forks: number; updated: string };

async function fetchCore(repo: string): Promise<Core> {
  const done = (core: Core) => {
    writeCache(`repo:${repo}`, core);
    return core;
  };
  try {
    const r = (await (await githubGet(`/repos/${OWNER}/${repo}`)).json()) as {
      stargazers_count: number;
      forks_count: number;
      pushed_at: string;
    };
    return done({ stars: r.stargazers_count, forks: r.forks_count, updated: r.pushed_at });
  } catch (primary) {
    // Second source with its own rate limit, used only when GitHub's API refuses.
    try {
      const res = await fetch(`https://ungh.cc/repos/${OWNER}/${repo}`);
      if (!res.ok) throw new Error("fallback unavailable");
      const { repo: r } = (await res.json()) as {
        repo: { stars: number; forks: number; pushedAt: string };
      };
      return done({ stars: r.stars, forks: r.forks, updated: r.pushedAt });
    } catch {
      throw primary;
    }
  }
}

/** Live stars, forks, last update and languages for one repository. Shows the saved snapshot until GitHub answers. */
export function useRepoStats(project: RepoSnapshot | undefined): RepoStats | undefined {
  const core = useQuery({
    queryKey: ["repository-stats", project?.repo],
    enabled: Boolean(project),
    queryFn: () => fetchCore(project?.repo ?? ""),
    ...(project
      ? {
          initialData: () =>
            readCache<Core>(`repo:${project.repo}`) ?? {
              stars: project.stars,
              forks: project.forks,
              updated: project.updated,
            },
          initialDataUpdatedAt: 0,
        }
      : {}),
    staleTime: 60000,
    refetchInterval: FIVE_MINUTES,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: 2,
  });
  const langs = useQuery({
    queryKey: ["repository-languages", project?.repo],
    enabled: Boolean(project),
    queryFn: async () => {
      const data = (await (
        await githubGet(`/repos/${OWNER}/${project?.repo}/languages`)
      ).json()) as Record<string, number>;
      const names = Object.keys(data);
      if (!names.length) throw new Error("no languages reported");
      writeCache(`langs:${project?.repo}`, names);
      return names;
    },
    ...(project
      ? {
          initialData: () => readCache<string[]>(`langs:${project.repo}`) ?? project.languages,
          initialDataUpdatedAt: 0,
        }
      : {}),
    staleTime: 3600000,
    retry: 1,
  });
  if (!project || !core.data) return undefined;
  return {
    ...core.data,
    languages: langs.data ?? project.languages,
    live: isLiveQuery(core),
    ...(core.error ? { error: core.error.message } : {}),
  };
}

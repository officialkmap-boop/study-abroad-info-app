import { AdminReportControls } from "@/components/admin-report-controls";
import { hasHosteverPersistence, listStoredReports } from "@/lib/hostever-repository";
import { getSupabaseAdminClient } from "@/lib/supabase-admin";

export const metadata = {
  title: "Admin Community",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type StoredReport = {
  created_at: string;
  details: string;
  id: string;
  reason: string;
  reviewed_at: string | null;
  reviewed_by: string | null;
  status: string;
};

async function getStoredReports() {
  if (hasHosteverPersistence()) {
    try {
      const reports = await listStoredReports();
      return { available: Boolean(reports), reports: reports ?? [] };
    } catch {
      return { available: false as const, reports: [] as StoredReport[] };
    }
  }

  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return { available: false as const, reports: [] as StoredReport[] };
  }

  const { data, error } = await supabase
    .from("reports")
    .select("id,reason,details,status,created_at,reviewed_at,reviewed_by")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    return { available: false as const, reports: [] as StoredReport[] };
  }

  return { available: true as const, reports: (data ?? []) as StoredReport[] };
}

export default async function AdminCommunityPage() {
  const queue = await getStoredReports();

  return (
    <section className="page-shell py-12 md:py-16">
      <div className="mb-8 max-w-3xl">
        <span className="section-label">Moderation queue</span>
        <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Review student reports before they influence public evidence.
        </h1>
        <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
          Reports are private operational submissions. They can trigger a source
          check, but they never become an official fact by themselves.
        </p>
      </div>

      <div className="space-y-4">
        {!queue.available ? (
          <p className="reading-panel rounded-[2rem] p-6 text-[var(--danger)]">
            Persistent moderation storage is unavailable. Check the Hostever
            PostgreSQL configuration and migration status before reviewing reports.
          </p>
        ) : queue.reports.length ? queue.reports.map((item) => (
          <article key={item.id} className="reading-panel rounded-[2rem] p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="chip">Student report</span>
                  <span className="chip">{item.reason}</span>
                </div>
                <h2 className="display-copy mt-4 text-2xl font-semibold">
                  Report {item.id}
                </h2>
              </div>
              <span className="chip">{item.status}</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Submitted {item.created_at}
            </p>
            <div className="mt-4 rounded-[1.3rem] border border-[var(--line)] bg-white p-4">
              <p className="whitespace-pre-wrap text-sm leading-7 text-[var(--foreground)]">
                {item.details}
              </p>
            </div>
            {item.reviewed_at && item.reviewed_by ? (
              <p className="mt-4 text-xs leading-6 text-[var(--muted)]">
                Last moderated by {item.reviewed_by} at {item.reviewed_at}
              </p>
            ) : null}
            <AdminReportControls reportId={item.id} status={item.status} />
          </article>
        )) : (
          <p className="reading-panel rounded-[2rem] p-6 text-[var(--muted)]">
            No stored student reports are waiting for review.
          </p>
        )}
      </div>
    </section>
  );
}

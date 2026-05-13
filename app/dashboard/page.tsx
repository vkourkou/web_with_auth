import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken, COOKIE_NAME } from "@/lib/auth";
import LogoutButton from "./logout-button";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  const user = token ? await verifyToken(token) : null;

  if (!user) redirect("/login");

  return (
    <div className="min-h-screen bg-muted/40">
      {/* Top bar */}
      <header className="border-b bg-background">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight">MyApp</span>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user.email}</span>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user.name.split(" ")[0]}!</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your account today.</p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="rounded-xl border bg-background p-5 shadow-sm">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="text-3xl font-bold mt-1">{s.value}</p>
              <p className="text-xs text-green-600 mt-1">{s.change}</p>
            </div>
          ))}
        </div>

        {/* Recent activity */}
        <div className="rounded-xl border bg-background shadow-sm">
          <div className="px-6 py-4 border-b">
            <h2 className="font-semibold">Recent activity</h2>
          </div>
          <ul className="divide-y">
            {ACTIVITY.map((a, i) => (
              <li key={i} className="px-6 py-4 flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{a.icon}</span>
                  <span>{a.text}</span>
                </div>
                <span className="text-muted-foreground">{a.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

const STATS = [
  { label: "Total users", value: "1,284", change: "+12% this month" },
  { label: "Revenue", value: "$9,420", change: "+8% this month" },
  { label: "Active sessions", value: "342", change: "+3% today" },
  { label: "Uptime", value: "99.9%", change: "Last 30 days" },
];

const ACTIVITY = [
  { icon: "👤", text: "New user registered", time: "2 min ago" },
  { icon: "💳", text: "Payment received — $49.00", time: "14 min ago" },
  { icon: "🔔", text: "Alert resolved — API latency spike", time: "1 hr ago" },
  { icon: "🚀", text: "Deployment completed — v1.2.4", time: "3 hr ago" },
  { icon: "📧", text: "Newsletter sent to 1,240 subscribers", time: "Yesterday" },
];

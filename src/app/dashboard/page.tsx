import { redirect } from "next/navigation";

import { signout } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="mx-auto flex min-h-svh max-w-2xl flex-col gap-6 p-8">
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight">TipReckoner</h1>
        <form action={signout}>
          <Button type="submit" variant="outline" size="sm">
            Sign out
          </Button>
        </form>
      </header>

      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <p className="text-muted-foreground">
          Signed in as <span className="text-foreground">{user.email}</span>.
        </p>
        <p className="text-sm text-muted-foreground">
          This is a placeholder. Nightly tip-pool tooling lands in upcoming
          sessions.
        </p>
      </section>
    </main>
  );
}

import { createClient } from '@supabase/supabase-js';

// Force Next.js to read Supabase fresh on every visit (no stale cache)
export const dynamic = 'force-dynamic';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function Home() {
  // 1. Read the subscription status register
  const { data: site } = await supabase
    .from('site_config')
    .select('business_name, is_active')
    .eq('id', 1)
    .single();

  // 2. Kill-Switch Gate: Block access if subscription is inactive
  if (!site || !site.is_active) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white p-6 text-center">
        <h1 className="text-3xl font-bold mb-2">Website Temporarily Unavailable</h1>
        <p className="text-zinc-400 max-w-md">
          This site is currently paused. If you are the business owner, please renew your monthly subscription to restore access immediately.
        </p>
      </main>
    );
  }

  // 3. Active Site: Render the client's business homepage
  return (
    <main className="min-h-screen bg-white text-zinc-900">
      <header className="border-b px-8 py-5 flex justify-between items-center">
        <span className="text-xl font-bold">{site.business_name}</span>
        <span className="text-sm text-emerald-600 font-medium">● Open Today: 9 AM – 8 PM</span>
      </header>

      <section className="max-w-4xl mx-auto px-8 py-24 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight mb-6">
          Modern Care You Can Trust
        </h1>
        <p className="text-lg text-zinc-600 mb-8">
          Book appointments, ask about pricing, or get directions instantly using our 24/7 AI assistant.
        </p>
        <button className="bg-zinc-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-zinc-800">
          Book an Appointment
        </button>
      </section>
    </main>
  );
}
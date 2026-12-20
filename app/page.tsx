import { Activity, ArrowUpLeft, BarChart3, Bot, Facebook, Instagram, LayoutDashboard, Lightbulb, Megaphone, ShieldCheck, Sparkles, Target, Wallet } from "lucide-react";

const stats = [
  { label: "إجمالي الإنفاق", value: "—", note: "اربط حسابك الإعلاني لعرض البيانات", icon: Wallet },
  { label: "مرات الظهور", value: "—", note: "بانتظار بيانات Meta", icon: Activity },
  { label: "النقرات", value: "—", note: "بانتظار بيانات Meta", icon: Target },
  { label: "العائد على الإنفاق", value: "—", note: "سيظهر بعد المزامنة", icon: BarChart3 }
];

const nav = [
  { label: "لوحة التحكم", icon: LayoutDashboard, active: true },
  { label: "الحملات الإعلانية", icon: Megaphone },
  { label: "التحليلات والتقارير", icon: BarChart3 },
  { label: "مساعد الذكاء الاصطناعي", icon: Bot },
  { label: "التوصيات الذكية", icon: Lightbulb }
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-l border-slate-200 bg-white p-5 lg:block">
          <div className="mb-10 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-indigo-600 text-lg font-black text-white">A</div>
            <div><div className="text-xl font-extrabold tracking-tight">ATI AI</div><div className="text-xs text-slate-500">ذكاء إعلاني متقدم</div></div>
          </div>
          <div className="mb-3 px-3 text-xs font-bold text-slate-400">القائمة الرئيسية</div>
          <nav className="space-y-1">
            {nav.map((item) => <div key={item.label} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${item.active ? "bg-indigo-50 text-indigo-700" : "text-slate-600"}`}><item.icon size={18}/>{item.label}</div>)}
          </nav>
          <div className="mt-10 rounded-2xl bg-slate-950 p-4 text-white">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold"><ShieldCheck size={17}/> تحكم آمن</div>
            <p className="text-xs leading-6 text-slate-300">لن يتم إطلاق حملة أو تغيير ميزانية دون موافقتك الصريحة.</p>
          </div>
          <div className="mt-8 border-t border-slate-100 pt-5 text-xs text-slate-400">الإصدار الأولي · ATI AI</div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 md:px-8">
            <div><div className="text-sm text-slate-500">مساحة العمل الشخصية</div><h1 className="mt-1 text-xl font-extrabold">لوحة التحكم</h1></div>
            <div className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600"><span className="h-2 w-2 rounded-full bg-amber-400"/><span>غير متصل بـ Meta</span></div>
          </header>

          <div className="mx-auto max-w-7xl p-5 md:p-8">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-slate-950 via-indigo-950 to-indigo-700 p-6 text-white md:p-9">
              <div className="relative z-10 max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs"><Sparkles size={14}/> منصة الذكاء الإعلاني</div>
                <h2 className="text-2xl font-black leading-relaxed md:text-3xl">قرارات إعلانية أذكى، ونتائج أوضح.</h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-indigo-100">حلّل أداء حملاتك، اكتشف فرص التحسين، وخطط لخطوتك القادمة بمساعدة الذكاء الاصطناعي.</p>
                <button className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-indigo-800">ابدأ التحليل <ArrowUpLeft size={16}/></button>
              </div>
              <div className="absolute -left-12 -top-20 h-72 w-72 rounded-full border border-white/10"/><div className="absolute -left-2 -top-10 h-52 w-52 rounded-full border border-white/10"/>
            </div>

            <div className="mt-8 flex items-center justify-between"><div><h3 className="font-extrabold">نظرة عامة</h3><p className="mt-1 text-xs text-slate-500">مؤشرات حساباتك الإعلانية</p></div><span className="text-xs text-slate-400">آخر 7 أيام</span></div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-slate-500">{stat.label}</span><span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-50 text-indigo-600"><stat.icon size={18}/></span></div><div className="mt-4 text-3xl font-black">{stat.value}</div><p className="mt-2 text-xs text-slate-400">{stat.note}</p></div>)}
            </div>

            <div className="mt-8 grid gap-5 xl:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 xl:col-span-2">
                <div className="flex items-center justify-between"><h3 className="font-extrabold">أداء الحملات</h3><span className="text-xs text-slate-400">سيظهر بعد ربط Meta</span></div>
                <div className="mt-6 grid h-48 place-items-center rounded-xl border border-dashed border-slate-200 bg-slate-50 text-center"><div><BarChart3 className="mx-auto text-slate-300" size={34}/><p className="mt-3 text-sm font-semibold text-slate-500">لا توجد بيانات للعرض حالياً</p><p className="mt-1 text-xs text-slate-400">اربط حسابك الإعلاني لمزامنة النتائج</p></div></div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-extrabold">الحسابات المرتبطة</h3>
                <div className="mt-5 flex items-center gap-3 rounded-xl border border-slate-100 p-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600"><Facebook size={20}/></span><div className="flex-1"><div className="text-sm font-bold">Facebook Ads</div><div className="text-xs text-slate-400">غير متصل</div></div><span className="h-2 w-2 rounded-full bg-slate-300"/></div>
                <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-100 p-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-pink-50 text-pink-600"><Instagram size={20}/></span><div className="flex-1"><div className="text-sm font-bold">Instagram Ads</div><div className="text-xs text-slate-400">غير متصل</div></div><span className="h-2 w-2 rounded-full bg-slate-300"/></div>
                <button className="mt-5 w-full rounded-xl border border-indigo-200 px-4 py-3 text-sm font-bold text-indigo-700">إعداد الربط لاحقاً</button>
              </div>
            </div>
            <p className="mt-8 text-center text-xs text-slate-400">ATI AI · منصة خاصة لإدارة وتحليل الإعلانات بذكاء وأمان</p>
          </div>
        </section>
      </div>
    </main>
  );
}

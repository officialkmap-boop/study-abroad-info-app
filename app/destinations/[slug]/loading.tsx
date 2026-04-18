export default function LoadingDestinationPage() {
  return (
    <section className="page-shell py-12 md:py-16">
      <div className="reading-panel rounded-[2rem] p-7 md:p-10">
        <div className="h-7 w-36 rounded-full bg-[rgba(21,86,70,0.12)]" />
        <div className="mt-6 h-12 w-2/3 rounded-[1rem] bg-[rgba(25,24,17,0.08)]" />
        <div className="mt-4 h-24 rounded-[1.5rem] bg-[rgba(25,24,17,0.06)]" />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="h-28 rounded-[1.5rem] bg-[rgba(25,24,17,0.06)]" />
          <div className="h-28 rounded-[1.5rem] bg-[rgba(25,24,17,0.06)]" />
          <div className="h-28 rounded-[1.5rem] bg-[rgba(25,24,17,0.06)]" />
        </div>
      </div>
    </section>
  );
}

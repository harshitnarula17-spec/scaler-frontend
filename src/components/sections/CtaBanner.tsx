export default function CtaBanner() {
  return (
    <section className="py-16">
      <div className="section-container">
        <div className="rounded-3xl border border-scaler-border bg-gradient-to-r from-scaler-accent/20 via-scaler-surface-elevated to-scaler-accent/10 p-12 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Ready to join Scaler and take your first step towards success?
          </h2>
          <button className="mt-6 rounded-full bg-white px-8 py-3 text-sm font-semibold text-scaler-bg transition-opacity hover:opacity-90">
            Download Brochure
          </button>
        </div>
      </div>
    </section>
  );
}

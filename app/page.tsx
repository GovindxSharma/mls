import SellerForm from "@/components/SellerForm";
import BuyerSection from "@/components/BuyerSection";
import Terms from "@/components/Terms";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)]">

      {/* HERO INTRO SECTION */}
      <section className="relative bg-gradient-to-b from-[var(--card)] to-[var(--background)] py-20 px-6 border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto text-center">

          <h1 className="text-4xl md:text-5xl font-bold text-[var(--foreground)]">
            Canada’s Trusted MLS Property Platform
          </h1>

          <p className="mt-4 text-[var(--muted)] max-w-3xl mx-auto">
            Buy, sell, and rent properties across Canada with verified listings,
            transparent terms, and a seamless real-estate experience.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a
              href="#seller"
              className="btn-primary"
            >
              List a Property
            </a>

            <a
              href="#buyer"
              className="btn-secondary"
            >
              Find a Home
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 1 - SELLER LISTING */}
      <section
        id="seller"
        className="py-20 px-6 bg-[var(--card)] border-b border-[var(--border)]"
      >
        <div className="max-w-6xl mx-auto">

          <h2 className="text-3xl font-semibold text-center text-[var(--foreground)]">
            List Your Property
          </h2>

          <p className="text-center text-[var(--muted)] mt-2 mb-10">
            Reach thousands of potential buyers and renters instantly.
          </p>

          <div className="premium-card p-6">
            <SellerForm />
          </div>

        </div>
      </section>

      {/* SECTION 2 - BUYER AREA */}
      <section
        id="buyer"
        className="py-20 px-6 bg-gradient-to-b from-[var(--background)] to-[var(--card)] border-b border-[var(--border)]"
      >
        <div className="max-w-6xl mx-auto">
          <BuyerSection />
        </div>
      </section>

      {/* SECTION 3 - TERMS */}
      <section
        id="terms"
        className="py-20 px-6 bg-[var(--card)]"
      >
        <div className="max-w-6xl mx-auto">
          <Terms />
        </div>
      </section>

    </div>
  );
}


import { ShieldCheck, Clock, Headset, CreditCard } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Secure Booking",
    description: "Book your tickets through a secure and reliable platform.",
  },
  {
    icon: Clock,
    title: "Save Your Time",
    description: "Find and book tickets without standing in long queues.",
  },
  {
    icon: CreditCard,
    title: "Easy Payments",
    description: "Enjoy convenient online payment options.",
  },
  {
    icon: Headset,
    title: "Customer Support",
    description: "Get assistance whenever you need help with your journey.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-[#F8FAFC] px-6 py-16 dark:bg-[#0B1220] md:px-10">
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-12 max-w-xl text-center">
          <h2 className="text-3xl font-extrabold text-[#0F172A] dark:text-white">
            Why Choose TicketBari?
          </h2>
          <p className="mt-3 text-[#64748B] dark:text-gray-400">
            Everything you need for a comfortable and hassle-free journey.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-[#131C2E]"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E] dark:bg-teal-900/30 dark:text-teal-400">
                  <Icon size={28} />
                </div>

                <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64748B] dark:text-gray-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;

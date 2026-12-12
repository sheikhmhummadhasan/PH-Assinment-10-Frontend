"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FaTrain,
  FaBus,
  FaPlane,
  FaShip,
  FaPlus,
} from "react-icons/fa";
import { toast } from "react-hot-toast";
import { postTicket } from "@/app/lib/machin";
import { authClient, useSession } from "@/app/lib/auth-client";

const Add_tickets_client = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [transportType, setTransportType] = useState("Bus");

  const transportOptions = [
    { name: "Bus", icon: FaBus },
    { name: "Train", icon: FaTrain },
    { name: "Launch", icon: FaShip },
    { name: "Flight", icon: FaPlane },
  ];

  const perkOptions = [
    "AC",
    "WiFi",
    "Comfortable Seats",
    "Food",
    "Charging Port",
    "Entertainment",
  ];

  const {data:session, error} = useSession();
  const userId = session?.user?.id;
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(e.target);
      const imageFile = formData.get("image");

      if (!imageFile || !imageFile.size) {
        throw new Error("Please select a ticket image");
      }

      const imageData = new FormData();
      imageData.append("image", imageFile);

      const imageResponse = await fetch(
        `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
        {
          method: "POST",
          body: imageData,
        }
      );

      const imageResult = await imageResponse.json();

      if (!imageResponse.ok || !imageResult.success) {
        throw new Error("Image upload failed");
      }

      const data = Object.fromEntries(formData.entries());

      const ticketData = {
        ticketTitle: data.ticketTitle,
        image: imageResult.data.url,
        from: data.from,
        to: data.to,
        transportType,
        price: Number(data.price),
        quantity: Number(data.quantity),
        perks: formData.getAll("perks"),
        departureDate: data.departureDate,
        departureTime: new Date(
          `2000-01-01T${data.departureTime}`
        ).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
        status: "pending",
        isAvalabel: true,
        isAdvertised:false,
        createdBY:userId,
        createdAT: new Date()
      };

      const response = await postTicket(ticketData)

      toast.success("Ticket added successfully!");
      e.target.reset();
      setTransportType("Bus");
      router.push("/vandorDashbord/my-tickets");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Something went wrong");
      console.log(error)
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-sm outline-none focus:border-[#0F766E] dark:border-slate-700 dark:bg-[#131C2E] dark:text-white";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#334155] dark:text-[#CBD5E1]";

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      <div>
        <p className="text-sm font-semibold text-[#0F766E]">
          VENDOR DASHBOARD / ADD TICKET
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#0F172A] dark:text-white">
          Add New Ticket
        </h1>
        <p className="mt-2 text-sm text-[#64748B] dark:text-[#94A3B8]">
          Add your journey details and submit for approval.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-[#131C2E] sm:p-8"
      >
        <div>
          <label className={labelClass}>Ticket Title *</label>
          <input
            required
            name="ticketTitle"
            placeholder="Dhaka to Sylhet Intercity"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Ticket Image *</label>
          <input
            required
            type="file"
            name="image"
            accept="image/*"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Transport Type *</label>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {transportOptions.map((transport) => {
              const Icon = transport.icon;

              return (
                <button
                  key={transport.name}
                  type="button"
                  onClick={() => setTransportType(transport.name)}
                  className={`flex items-center justify-center gap-2 rounded-lg border p-3 text-sm font-semibold ${
                    transportType === transport.name
                      ? "border-[#0F766E] bg-[#CCFBF1] text-[#0F766E]"
                      : "border-[#E2E8F0] text-[#64748B] dark:border-slate-700"
                  }`}
                >
                  <Icon />
                  {transport.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className={labelClass}>Departure From *</label>
            <input
              required
              name="from"
              placeholder="Dhaka"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Destination To *</label>
            <input
              required
              name="to"
              placeholder="Sylhet"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Departure Date *</label>
            <input
              required
              type="date"
              name="departureDate"
              min={new Date().toISOString().split("T")[0]}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Departure Time *</label>
            <input
              required
              type="time"
              name="departureTime"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Ticket Price (৳) *</label>
            <input
              required
              type="number"
              min="1"
              name="price"
              placeholder="450"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Available Quantity *</label>
            <input
              required
              type="number"
              min="1"
              name="quantity"
              placeholder="100"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Ticket Facilities / Perks</label>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {perkOptions.map((perk) => (
              <label
                key={perk}
                className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] p-3 text-sm text-[#475569] dark:border-slate-700 dark:text-[#CBD5E1]"
              >
                <input
                  type="checkbox"
                  name="perks"
                  value={perk}
                  className="accent-[#0F766E]"
                />
                {perk}
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-6 py-3 font-semibold text-white transition hover:bg-[#115E59] disabled:opacity-60"
        >
          <FaPlus />
          {loading ? "Submitting..." : "Submit Ticket"}
        </button>
      </form>
    </div>
  );
};

export default Add_tickets_client;

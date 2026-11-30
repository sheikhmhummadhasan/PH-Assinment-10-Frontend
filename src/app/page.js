export const instant = false
import HeroBanner from "@/Components/Home/HeroBanner";
import Advertisement from "@/Components/Home/Advertisement";
import LatestTickets from "@/Components/Home/LatestTickets";
import PopularRoutes from "@/Components/Home/PopularRoutes";
import WhyChooseUs from "@/Components/Home/WhyChooseUs";
import { getTickets } from "./lib/machin";

const HomePage = async () => {
  const tickets = await getTickets();
  console.log(tickets)
  return (
    <main>
      <HeroBanner />
      <Advertisement tickets={tickets} />
      <LatestTickets tickets={tickets} />
      <PopularRoutes />
      <WhyChooseUs />
    </main>
  );
};

export default HomePage;

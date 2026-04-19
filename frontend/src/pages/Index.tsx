import HeroSection from "@/components/HeroSection";
import AnalyticsSection from "@/components/AnalyticsSection";
import HistoryTable from "@/components/HistoryTable";
import LiveActivityFeed from "@/components/LiveActivityFeed";
import { motion } from "framer-motion";

const Index = () => {
  return (
    <div>
      <HeroSection />
      <LiveActivityFeed />

      {/* Quick Analytics Preview */}
      <section className="py-20 relative">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="section-label">Analytics</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4">Claims Intelligence</h2>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
              Real-time insights into fraud detection performance and claim patterns.
            </p>
          </motion.div>
          <AnalyticsSection />
        </div>
      </section>

      {/* History Preview */}
      <section className="py-20 relative">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="section-label">History</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4">Recent Predictions</h2>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
              Track and review all fraud detection results in one place.
            </p>
          </motion.div>
          <HistoryTable />
        </div>
      </section>
    </div>
  );
};

export default Index;

import { motion } from "framer-motion";
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, AreaChart, Area
} from "recharts";
import { TrendingUp, PieChart as PieIcon, BarChart3, Activity } from "lucide-react";

const fraudDistribution = [
  { name: "Legitimate", value: 72, color: "hsl(160, 84%, 39%)" },
  { name: "Fraudulent", value: 28, color: "hsl(347, 77%, 50%)" },
];

const severityData = [
  { name: "Trivial", claims: 120, fill: "hsl(var(--primary) / 0.4)" },
  { name: "Minor", claims: 340, fill: "hsl(var(--primary) / 0.6)" },
  { name: "Major", claims: 280, fill: "hsl(var(--primary) / 0.8)" },
  { name: "Total Loss", claims: 95, fill: "hsl(var(--primary))" },
];

const claimAmountData = [
  { range: "0-5K", count: 45 },
  { range: "5-15K", count: 120 },
  { range: "15-30K", count: 200 },
  { range: "30-50K", count: 150 },
  { range: "50-75K", count: 80 },
  { range: "75K+", count: 30 },
];

const trendData = [
  { month: "Jan", fraud: 12, legit: 45 },
  { month: "Feb", fraud: 18, legit: 52 },
  { month: "Mar", fraud: 15, legit: 48 },
  { month: "Apr", fraud: 22, legit: 55 },
  { month: "May", fraud: 28, legit: 60 },
  { month: "Jun", fraud: 20, legit: 58 },
  { month: "Jul", fraud: 35, legit: 62 },
  { month: "Aug", fraud: 25, legit: 65 },
];

const tooltipStyle = {
  background: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: "12px",
  fontSize: "12px",
  padding: "8px 12px",
  boxShadow: "0 8px 32px -8px rgba(0,0,0,0.3)",
};

interface ChartCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  delay?: number;
}

const ChartCard = ({ title, icon, children, delay = 0 }: ChartCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ type: "spring", stiffness: 70, damping: 25, delay }}
    className="glass-card-hover p-6"
  >
    <div className="flex items-center gap-2 mb-6">
      <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
    </div>
    {children}
  </motion.div>
);

const AnalyticsSection = () => {
  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Claims", value: "1,247", change: "+12%", positive: true },
          { label: "Fraud Detected", value: "348", change: "+8%", positive: false },
          { label: "Avg Risk Score", value: "42.3", change: "-5%", positive: true },
          { label: "Accuracy Rate", value: "98.5%", change: "+0.3%", positive: true },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 70, damping: 25, delay: i * 0.1 }}
            className="glass-card-hover p-5"
          >
            <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
            <div className="flex items-end gap-2 mt-2">
              <span className="text-2xl font-bold text-foreground">{stat.value}</span>
              <span className={`text-xs font-medium pb-0.5 ${stat.positive ? "text-success" : "text-danger"}`}>
                {stat.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend */}
        <ChartCard title="Detection Trends" icon={<Activity className="w-4 h-4 text-primary" />} delay={0.1}>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="fraudGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(347, 77%, 50%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(347, 77%, 50%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="legitGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))", fontWeight: 500 }} axisLine={false} tickLine={false} dy={10} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))", fontWeight: 500 }} axisLine={false} tickLine={false} dx={-10} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: 'hsl(var(--border))', strokeWidth: 1, strokeDasharray: '4 4' }} />
              <Area type="monotone" dataKey="legit" stroke="hsl(160, 84%, 39%)" fill="url(#legitGrad)" strokeWidth={2.5} activeDot={{ r: 6, strokeWidth: 0, fill: "hsl(160, 84%, 39%)" }} />
              <Area type="monotone" dataKey="fraud" stroke="hsl(347, 77%, 50%)" fill="url(#fraudGrad)" strokeWidth={2.5} activeDot={{ r: 6, strokeWidth: 0, fill: "hsl(347, 77%, 50%)" }} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-6 mt-4">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-success" /> Legitimate
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-danger" /> Fraudulent
            </span>
          </div>
        </ChartCard>

        {/* Fraud Distribution */}
        <ChartCard title="Fraud Distribution" icon={<PieIcon className="w-4 h-4 text-primary" />} delay={0.2}>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={fraudDistribution}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={4}
                dataKey="value"
                strokeWidth={0}
              >
                {fraudDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-4">
            {fraudDistribution.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-xs text-muted-foreground">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                <span>{d.name}</span>
                <span className="font-semibold text-foreground">{d.value}%</span>
              </div>
            ))}
          </div>
        </ChartCard>

        {/* Claim Amounts */}
        <ChartCard title="Claim Amount Distribution" icon={<BarChart3 className="w-4 h-4 text-primary" />} delay={0.3}>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={claimAmountData}>
              <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="range" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))", fontWeight: 500 }} axisLine={false} tickLine={false} dy={10} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))", fontWeight: 500 }} axisLine={false} tickLine={false} dx={-10} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'hsl(var(--primary) / 0.1)', radius: 4 }} />
              <Bar dataKey="count" radius={[6, 6, 0, 0]} animationDuration={1500}>
                {claimAmountData.map((_, i) => (
                  <Cell key={i} fill={`hsl(234, 85%, ${55 + i * 5}%)`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Severity */}
        <ChartCard title="Incident Severity Analysis" icon={<TrendingUp className="w-4 h-4 text-primary" />} delay={0.4}>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={severityData} layout="vertical">
              <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis type="number" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))", fontWeight: 500 }} axisLine={false} tickLine={false} dy={10} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))", fontWeight: 500 }} width={70} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'hsl(var(--primary) / 0.1)', radius: 4 }} />
              <Bar dataKey="claims" radius={[0, 6, 6, 0]} animationDuration={1500}>
                {severityData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
};

export default AnalyticsSection;

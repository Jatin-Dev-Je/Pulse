import * as React from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function StatCard({ title, value, icon, className = "", style }: StatCardProps) {
  return (
    <div 
      className={`bg-[#2D2D47]/50 backdrop-blur-sm rounded-xl p-6 border border-white/5 ${className}`}
      style={style}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-400 font-medium mb-2">{title}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
        <div className="text-xl opacity-60">{icon}</div>
      </div>
    </div>
  );
}

export function DashboardStats() {
  const stats = [
    {
      title: "PDFs Uploaded 📚",
      value: "12",
      icon: "📚",
    },
    {
      title: "Quizzes Attempted 🌟",
      value: "25",
      icon: "🌟",
    },
    {
      title: "Avg Score 📊",
      value: "85%",
      icon: "📊",
    },
    {
      title: "Time Studied 🕐",
      value: "15h",
      icon: "🕐",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <StatCard
          key={index}
          title={stat.title}
          value={stat.value}
          icon={stat.icon}
          className="animate-fade-in-up"
          style={{ animationDelay: `${index * 100}ms` } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
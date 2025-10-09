import * as React from "react";

interface ActivityItem {
  id: string;
  quiz: string;
  score: string;
  weakTopic: string;
}

interface RecentActivityProps {
  className?: string;
}

export function RecentActivity({ className = "" }: RecentActivityProps) {
  const activities: ActivityItem[] = [
    {
      id: "1",
      quiz: "Math Quiz 1",
      score: "90%",
      weakTopic: "Algebra",
    },
    {
      id: "2", 
      quiz: "Science Quiz 2",
      score: "75%",
      weakTopic: "Physics",
    },
    {
      id: "3",
      quiz: "History Quiz 3", 
      score: "80%",
      weakTopic: "World War II",
    },
    {
      id: "4",
      quiz: "English Quiz 4",
      score: "85%",
      weakTopic: "Grammar",
    },
  ];

  return (
    <div className={`h-full flex flex-col space-y-3 ${className}`}>
      <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
      
      {/* Table Container */}
      <div className="flex-1 bg-[#2D2D47]/50 backdrop-blur-sm rounded-xl border border-white/5 overflow-hidden flex flex-col">
        {/* Table Header */}
        <div className="grid grid-cols-3 gap-6 px-6 py-4 bg-[#2D2D47]/30 border-b border-white/5 flex-shrink-0">
          <div className="text-sm font-medium text-gray-400">Quiz</div>
          <div className="text-sm font-medium text-gray-400">Score</div>
          <div className="text-sm font-medium text-gray-400">Weak Topics</div>
        </div>

        {/* Scrollable Table Rows */}
        <div className="flex-1 overflow-y-auto">
          <div className="divide-y divide-white/5">
            {activities.map((activity) => (
              <div key={activity.id} className="grid grid-cols-3 gap-6 px-6 py-4 hover:bg-white/5 transition-colors">
                <div className="text-sm text-white font-medium">{activity.quiz}</div>
                <div className="text-sm text-green-400 font-semibold">{activity.score}</div>
                <div className="text-sm text-gray-400">{activity.weakTopic}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
"use client";

import React from "react";
import { StatsCard } from "./StatsCard";
import { ScoreOverTime } from "./ScoreOverTime";
import { AccuracyByTopic } from "./AccuracyByTopic";
import { ChapterPerformance } from "./ChapterPerformance";
import { WeakTopicCard } from "./WeakTopicCard";

export function ProgressDashboard() {
  // In a real app, this data would come from an API
  const stats = {
    totalQuizzes: 120,
    averageScore: "85%",
    bestSubject: "Mathematics",
  };

  const weakTopics = [
    {
      id: 1,
      name: "Quadratic Equations",
      accuracy: "60%",
      image: "/images/quadratic-equations.jpg",
    },
    {
      id: 2,
      name: "Trigonometry",
      accuracy: "65%",
      image: "/images/trigonometry.jpg",
    },
    {
      id: 3,
      name: "Probability",
      accuracy: "70%",
      image: "/images/probability.jpg",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Progress Dashboard</h1>
        <p className="text-gray-400">
          Track your learning journey and identify areas for improvement.
        </p>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <StatsCard
          title="Total Quizzes"
          value={stats.totalQuizzes.toString()}
        />
        <StatsCard
          title="Average Score"
          value={stats.averageScore}
        />
        <StatsCard
          title="Best Subject"
          value={stats.bestSubject}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-8">
        <div className="bg-[#121130] rounded-lg p-6 lg:col-span-5">
          <ScoreOverTime />
        </div>
        <div className="bg-[#121130] rounded-lg p-6 lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
          <AccuracyByTopic />
          <ChapterPerformance />
        </div>
      </div>

      {/* Weak Topics */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-5">Weak Topics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {weakTopics.map((topic) => (
            <WeakTopicCard
              key={topic.id}
              name={topic.name}
              accuracy={topic.accuracy}
              image={topic.image}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
"use client";

import React, { useState } from 'react';
import Image from 'next/image';

export default function SettingsPage() {
  // State for form values
  const [name, setName] = useState('Jane Doe');
  const [email, setEmail] = useState('jane.doe@example.com');
  const [quizQuestions, setQuizQuestions] = useState('10 Questions, Multiple Choice');
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [notifications, setNotifications] = useState(true);
  const [theme, setTheme] = useState('dark'); // light, dark, system

  // Handle theme change
  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    // Implementation for actually changing the theme would go here
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Save settings logic would go here
    console.log('Settings saved');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-1">Settings</h1>
        <p className="text-gray-400">Personalize your Pulse experience.</p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Profile Section */}
        <div className="bg-[#1A1B26]/60 rounded-xl p-8 mb-8 backdrop-blur-sm border border-[#2A2B36]/50">
          <h2 className="text-xl font-bold text-white mb-6">Profile</h2>
          
          <div className="flex flex-col items-center sm:items-start sm:flex-row mb-6">
            <div className="relative mb-4 sm:mb-0 sm:mr-8">
              <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-indigo-500/20">
                <Image 
                  src="/profile-avatar.jpg" 
                  alt="Profile Avatar"
                  width={112}
                  height={112}
                  className="object-cover w-full h-full"
                />
              </div>
              <button 
                type="button"
                className="text-indigo-400 text-sm mt-2 hover:text-indigo-300 transition-colors text-center w-full"
              >
                Change Avatar
              </button>
            </div>
            
            <div className="w-full space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm text-gray-400 mb-1">Name</label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black/30 border border-gray-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm text-gray-400 mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/30 border border-gray-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Preferences Section */}
        <div className="bg-[#1A1B26]/60 rounded-xl p-8 mb-8 backdrop-blur-sm border border-[#2A2B36]/50">
          <h2 className="text-xl font-bold text-white mb-6">Preferences</h2>
          
          <div className="space-y-6">
            <div>
              <label htmlFor="quiz-defaults" className="block text-sm text-gray-400 mb-2">Quiz Defaults</label>
              <div className="relative">
                <select
                  id="quiz-defaults"
                  value={quizQuestions}
                  onChange={(e) => setQuizQuestions(e.target.value)}
                  className="w-full bg-black/30 border border-gray-700 rounded-md px-4 py-2 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500 pr-10"
                >
                  <option>5 Questions, Multiple Choice</option>
                  <option>10 Questions, Multiple Choice</option>
                  <option>15 Questions, Multiple Choice</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div>
              <label htmlFor="difficulty" className="block text-sm text-gray-400 mb-2">Difficulty</label>
              <div className="relative">
                <select
                  id="difficulty"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full bg-black/30 border border-gray-700 rounded-md px-4 py-2 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500 pr-10"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white text-sm font-medium">Notifications</h3>
                <p className="text-gray-400 text-xs mt-1">Enable or disable app notifications.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={notifications}
                  onChange={() => setNotifications(!notifications)}
                />
                <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>
          </div>
        </div>
        
        {/* Appearance Section */}
        <div className="bg-[#1A1B26]/60 rounded-xl p-8 mb-8 backdrop-blur-sm border border-[#2A2B36]/50">
          <h2 className="text-xl font-bold text-white mb-6">Appearance</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => handleThemeChange('light')}
              className={`flex flex-col items-center justify-center rounded-lg p-4 border transition-colors ${
                theme === 'light' 
                  ? 'bg-indigo-900/30 border-indigo-500/50' 
                  : 'bg-black/30 border-gray-700 hover:bg-black/40'
              }`}
            >
              <svg className="h-6 w-6 mb-2 text-gray-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <span className="text-sm text-gray-300">Light</span>
            </button>
            
            <button
              type="button"
              onClick={() => handleThemeChange('dark')}
              className={`flex flex-col items-center justify-center rounded-lg p-4 border transition-colors ${
                theme === 'dark' 
                  ? 'bg-indigo-900/30 border-indigo-500/50' 
                  : 'bg-black/30 border-gray-700 hover:bg-black/40'
              }`}
            >
              <svg className="h-6 w-6 mb-2 text-gray-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
              <span className="text-sm text-gray-300">Dark</span>
            </button>
            
            <button
              type="button"
              onClick={() => handleThemeChange('system')}
              className={`flex flex-col items-center justify-center rounded-lg p-4 border transition-colors ${
                theme === 'system' 
                  ? 'bg-indigo-900/30 border-indigo-500/50' 
                  : 'bg-black/30 border-gray-700 hover:bg-black/40'
              }`}
            >
              <svg className="h-6 w-6 mb-2 text-gray-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-sm text-gray-300">System</span>
            </button>
          </div>
        </div>
        
        {/* Data Management Section */}
        <div className="bg-[#1A1B26]/60 rounded-xl p-8 mb-10 backdrop-blur-sm border border-[#2A2B36]/50">
          <h2 className="text-xl font-bold text-white mb-6">Data Management</h2>
          
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-white font-medium">Export Your Data</h3>
                <p className="text-gray-400 text-sm mt-1">Download your quizzes and progress.</p>
              </div>
              <button 
                type="button"
                className="px-5 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-600 transition-colors"
              >
                Export
              </button>
            </div>
            
            <div className="border-t border-gray-700 pt-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-red-400 font-medium">Delete Account</h3>
                  <p className="text-gray-400 text-sm mt-1">This action is permanent and cannot be undone.</p>
                </div>
                <button 
                  type="button"
                  className="px-5 py-2 bg-red-700/80 text-white rounded-md hover:bg-red-600 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Save Button */}
        <div className="flex justify-end">
          <button 
            type="submit"
            className="px-8 py-3 bg-indigo-600 text-white font-medium rounded-full hover:bg-indigo-700 transition-colors"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
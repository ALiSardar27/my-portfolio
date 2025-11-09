import React from "react";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 text-center px-6 bg-gray-50 dark:bg-gray-900"
    >
      <h2 className="text-3xl font-bold mb-12">Projects</h2>

      <div className="flex flex-wrap justify-center gap-6">
        {/* Project 1: WaterCare */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md w-80 hover:scale-105 transition transform">
          <h3 className="text-xl font-semibold mb-3 text-blue-600">
            WaterCare (FYP)
          </h3>
          <p className="text-gray-700 dark:text-gray-300 text-sm mb-2">
            React Native (Expo) + Node.js + Express.js + PostgreSQL app for
            managing water supply and services.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 text-sm list-disc list-inside space-y-1">
            <li>User Registration & Login with Verification Code</li>
            <li>Role-Based Dashboards (Customer & Service Provider)</li>
            <li>Service Booking & Management in Real-Time</li>
            <li>Service Tracking & History</li>
            <li>Feedback & Ratings System</li>
            <li>Drainage Complaint Reporting</li>
            <li>Interactive Map Feature</li>
          </ul>
        </div>

        {/* Project 2: BillTrack Dashboard */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md w-80 hover:scale-105 transition transform">
          <h3 className="text-xl font-semibold mb-3 text-blue-600">
            BillTrack Dashboard
          </h3>
          <p className="text-gray-700 dark:text-gray-300 text-sm mb-2">
            Kotlin + Firebase app to manage bills, receive due date reminders,
            and track payments.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 text-sm list-disc list-inside space-y-1">
            <li>Add, edit, and delete bills</li>
            <li>Payment reminders via notifications</li>
            <li>Real-time tracking using Firebase Firestore</li>
          </ul>
        </div>

        {/* Project 3: 2-Wheel Robot Simulation */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md w-80 hover:scale-105 transition transform">
          <h3 className="text-xl font-semibold mb-3 text-blue-600">
            2-Wheel Robot Simulation
          </h3>
          <p className="text-gray-700 dark:text-gray-300 text-sm mb-2">
            ROS 2 + Gazebo + C++ simulation for designing and controlling a
            custom 2-wheel robot.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 text-sm list-disc list-inside space-y-1">
            <li>Robot design using SDF</li>
            <li>C++ control node for robot movement</li>
            <li>ROS 2 package and launch file integration</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

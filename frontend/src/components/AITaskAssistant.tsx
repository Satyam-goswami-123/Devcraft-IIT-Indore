import React, { useState } from "react";
import {
  MapPin,
  Wrench,
  User,
  RotateCcw,
  Users,
  CheckCircle,
  Zap,
  Loader,
} from "lucide-react";

// --- TypeScript Types ---
type Task = {
  id: string;
  title: string;
  location: string;
  priority: "High" | "Medium" | "Low";
  skill: "Delivery" | "Sanitation" | "Event Help";
  assignedTo?: string;
  status: "Unassigned" | "Assigned";
};
type Worker = {
  id: string;
  name: string;
  skills: ("Delivery" | "Sanitation" | "Event Help")[];
  location: string;
  workload: number; // 0 to 100
  isAvailable: boolean;
};

// --- Mock Data ---
const initialTasks: Task[] = [
  {
    id: "T01",
    title: "Urgent Food Delivery",
    location: "Civil Lines",
    priority: "High",
    skill: "Delivery",
    status: "Unassigned",
  },
  {
    id: "T02",
    title: "Waste Pickup Zone A",
    location: "Rajwada",
    priority: "Medium",
    skill: "Sanitation",
    status: "Unassigned",
  },
  {
    id: "T03",
    title: "Marathon Volunteer",
    location: "Nehru Park",
    priority: "Medium",
    skill: "Event Help",
    status: "Unassigned",
  },
  {
    id: "T04",
    title: "Package Delivery",
    location: "Vijay Nagar",
    priority: "Low",
    skill: "Delivery",
    status: "Unassigned",
  },
  {
    id: "T05",
    title: "Cleanliness Drive",
    location: "Palasia",
    priority: "High",
    skill: "Sanitation",
    status: "Unassigned",
  },
];
const initialWorkers: Worker[] = [
  {
    id: "W01",
    name: "Rohan Sharma",
    skills: ["Delivery"],
    location: "Near Rajwada",
    workload: 25,
    isAvailable: true,
  },
  {
    id: "W02",
    name: "Priya Verma",
    skills: ["Sanitation"],
    location: "Near Palasia",
    workload: 80,
    isAvailable: true,
  },
  {
    id: "W03",
    name: "Amit Singh",
    skills: ["Event Help", "Delivery"],
    location: "Near Vijay Nagar",
    workload: 10,
    isAvailable: true,
  },
  {
    id: "W04",
    name: "Sunita Devi",
    skills: ["Sanitation"],
    location: "Near Civil Lines",
    workload: 50,
    isAvailable: true,
  },
];

// --- Helper Components ---
const TaskCard = ({ task, key }: { task: Task; key?: any }) => {
  const priorityColor = {
    High: "bg-red-100 text-red-800 border-red-200",
    Medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
    Low: "bg-blue-100 text-blue-800 border-blue-200",
  }[task.priority];
  const skillIcon = {
    Delivery: <Zap className="h-4 w-4 text-orange-500" />,
    Sanitation: <Wrench className="h-4 w-4 text-blue-500" />,
    "Event Help": <Users className="h-4 w-4 text-green-500" />,
  }[task.skill];
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-bold text-gray-800">{task.title}</h4>
          <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
            <MapPin size={12} /> {task.location}
          </p>
        </div>
        <div
          className={`text-xs font-semibold px-2 py-1 rounded-full border ${priorityColor}`}
        >
          {task.priority}
        </div>
      </div>
      <div className="mt-4 pt-3 border-t border-dashed text-sm text-gray-600 flex items-center gap-2">
        {skillIcon} Requires: <span className="font-medium">{task.skill}</span>
      </div>
    </div>
  );
};

const WorkerCard = ({ worker, key }: { worker: Worker; key?: any }) => (
  <div className="bg-white p-4 rounded-lg border border-gray-200 flex items-center gap-4 transition-shadow hover:shadow-md">
    <div
      className={`relative w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center shrink-0`}
    >
      <User className="h-6 w-6 text-gray-500" />
      <span
        className={`absolute bottom-0 right-0 block h-3.5 w-3.5 rounded-full ${
          worker.isAvailable ? "bg-green-400" : "bg-gray-400"
        } border-2 border-white`}
      ></span>
    </div>
    <div className="flex-grow">
      <h4 className="font-bold text-gray-800">{worker.name}</h4>
      <div className="text-xs text-gray-500 flex flex-wrap gap-1 mt-1">
        {worker.skills.map((s) => (
          <span key={s} className="bg-gray-200 px-1.5 py-0.5 rounded">
            {s}
          </span>
        ))}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
        <div
          className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full"
          style={{ width: `${worker.workload}%` }}
        ></div>
      </div>
    </div>
  </div>
);

const LogItem = ({ message, time, key }: { message: string; time: string; key?: any }) => (
  <div className="flex items-start gap-3 py-3 border-b border-gray-100 animate-fade-in">
    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
    <div>
      <p className="text-sm text-gray-700">{message}</p>
      <p className="text-xs text-gray-400 mt-0.5">{time}</p>
    </div>
  </div>
);

// --- Main AI Task Assignment Component ---
export default function AITaskAssistant() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [workers, setWorkers] = useState<Worker[]>(initialWorkers);
  const [logs, setLogs] = useState<{ message: string; time: string }[]>([]);
  const [isAssigning, setIsAssigning] = useState(false);

  const runAIAssignment = () => {
    setIsAssigning(true);
    setLogs([]);

    let currentTasks = [...initialTasks];
    let currentWorkers = [...initialWorkers];

    const priorityOrder: Record<Task["priority"], number> = {
      High: 3,
      Medium: 2,
      Low: 1,
    };

    const unassignedTasks = currentTasks
      .filter((t) => t.status === "Unassigned")
      .sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);

    unassignedTasks.forEach((task, index) => {
      setTimeout(() => {
        const suitableWorkers = currentWorkers.filter(
          (w) => w.skills.includes(task.skill) && w.isAvailable
        );

        if (suitableWorkers.length > 0) {
          const bestWorker = suitableWorkers.sort(
            (a, b) => a.workload - b.workload
          )[0];

          const updatedTasks: Task[] = currentTasks.map((t) =>
            t.id === task.id
              ? { ...t, status: "Assigned" as "Assigned", assignedTo: bestWorker.name }
              : t
          );
          const updatedWorkers = currentWorkers.map((w) =>
            w.id === bestWorker.id
              ? { ...w, workload: Math.min(100, w.workload + 20) }
              : w
          );

          currentTasks = updatedTasks;
          currentWorkers = updatedWorkers;

          setTasks(currentTasks);
          setWorkers(currentWorkers);

          const logMessage = `AI assigned "${task.title}" to ${bestWorker.name} (Lowest workload).`;
          const newLogEntry = {
            message: logMessage,
            time: new Date().toLocaleTimeString(),
          };
          setLogs((prevLogs) => [...prevLogs, newLogEntry]);
        } else {
          const logMessage = `AI found no suitable worker for "${task.title}". Task remains unassigned.`;
          const newLogEntry = {
            message: logMessage,
            time: new Date().toLocaleTimeString(),
          };
          setLogs((prevLogs) => [...prevLogs, newLogEntry]);
        }

        if (index === unassignedTasks.length - 1) {
          setIsAssigning(false);
        }
      }, index * 1200);
    });

    if (unassignedTasks.length === 0) {
      setIsAssigning(false);
      setLogs([
        {
          message: "No unassigned tasks to process.",
          time: new Date().toLocaleTimeString(),
        },
      ]);
    }
  };

  const resetSimulation = () => {
    setTasks(initialTasks);
    setWorkers(initialWorkers);
    setLogs([]);
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen p-4 sm:p-6 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              AI Task Assignment Dashboard
            </h1>
            <p className="text-gray-600 mt-1">
              Intelligently assign tasks based on skills, location, and workload.
            </p>
          </div>
          <div className="flex gap-3 mt-4 sm:mt-0">
            <button
              onClick={resetSimulation}
              className="bg-white border border-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-lg hover:bg-gray-100 transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow-md"
            >
              <RotateCcw size={16} />
              Reset
            </button>
            <button
              onClick={runAIAssignment}
              disabled={isAssigning}
              className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center justify-center disabled:bg-blue-300 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
            >
              {isAssigning ? (
                <>
                  <Loader className="h-5 w-5 mr-2 animate-spin" />
                  AI is Assigning...
                </>
              ) : (
                <>
                  <Zap className="h-5 w-5 mr-2" />
                  Run AI Assignment
                </>
              )}
            </button>
          </div>
        </div>
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Tasks Box */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white/60 backdrop-blur-sm border border-gray-200 rounded-xl p-5 shadow-sm sticky top-20 max-h-[600px] overflow-y-auto">
              <h3 className="font-bold text-lg text-gray-800 mb-4">
                Unassigned Tasks (
                {tasks.filter((t) => t.status === "Unassigned").length})
              </h3>
              <div className="space-y-3">
                {tasks.filter((t) => t.status === "Unassigned").length > 0 ? (
                  tasks
                    .filter((t) => t.status === "Unassigned")
                    .map((task) => <TaskCard key={task.id} task={task} />)
                ) : (
                  <p className="text-sm text-gray-500 text-center py-10">
                    All tasks assigned!
                  </p>
                )}
              </div>
            </div>
          </div>
          {/* Workers Box */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white/60 backdrop-blur-sm border border-gray-200 rounded-xl p-5 shadow-sm sticky top-20 max-h-[600px] overflow-y-auto">
              <h3 className="font-bold text-lg text-gray-800 mb-4">
                Available Workforce (
                {workers.filter((w) => w.isAvailable).length})
              </h3>
              <div className="space-y-3">
                {workers.map((worker) => (
                  <WorkerCard key={worker.id} worker={worker} />
                ))}
              </div>
            </div>
          </div>
          {/* Logs Box */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm max-h-[610px] overflow-y-auto">
              <h3 className="font-bold text-lg text-gray-800 mb-4">
                AI Assignment Log
              </h3>
              <div className="space-y-1">
                {logs.length === 0 ? (
                  <p className="text-sm text-gray-500 text-center py-4">
                    Click "Run AI Assignment" to see the logs.
                  </p>
                ) : (
                  logs.map((log, index) => (
                    <LogItem
                      key={index}
                      message={log.message}
                      time={log.time}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
        /* Custom scrollbar for better look */
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 10px; }
        ::-webkit-scrollbar-thumb { background: #888; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #555; }
      `}</style>
    </div>
  );
}

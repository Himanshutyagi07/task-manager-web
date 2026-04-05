"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import CreateTaskForm from "@/components/tasks/CreateTaskForm";
import TaskCard from "@/components/tasks/TaskCard";
import { useTasks } from "@/hooks/useTasks";
import { Input } from "@/components/ui/input";
import { Search, Loader2, CheckSquare, LayoutDashboard, ListTodo } from "lucide-react";
import { useDebounce } from "@/hooks/useDebounce";

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const debouncedSearch = useDebounce(searchTerm, 500);

  const { data, isLoading, isError } = useTasks({
    page: 1,
    limit: 50,
    search: debouncedSearch,
    status: filter === "all" ? undefined : filter,
  });

  const tasks = data?.data?.data || [];

  const completedCount = tasks.filter((t) => t.completed).length;
  const activeCount = tasks.length - completedCount;

  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] dark:bg-[#0a0a0a] relative overflow-x-hidden overflow-y-auto">
      {/* Background Glow Effects */}
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-indigo-50/50 to-transparent dark:from-indigo-900/10 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-purple-200/40 dark:bg-purple-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-blue-200/40 dark:bg-blue-900/20 rounded-full blur-3xl pointer-events-none" />

      <Navbar />

      <main className="flex-1 w-full max-w-4xl mx-auto p-4 md:p-6 lg:p-10 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 mt-2">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">
              Dashboard
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Organize your tasks, reach your goals.
            </p>
          </div>

          <div className="flex gap-4">
            <div className="bg-white dark:bg-slate-900/50 backdrop-blur-md rounded-2xl p-4 shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-4">
              <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-xl">
                <ListTodo className="h-6 w-6" />
              </div>
              <div className="pr-4">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Tasks</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{tasks.length}</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900/50 backdrop-blur-md rounded-2xl p-4 shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-4">
              <div className="p-3 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-xl">
                <LayoutDashboard className="h-6 w-6" />
              </div>
              <div className="pr-4">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Completed</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{completedCount}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 md:p-8">
          <CreateTaskForm />

          <hr className="my-8 border-slate-200 dark:border-slate-800/80" />

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-11 bg-white dark:bg-slate-950/50 h-12 rounded-xl border-slate-200 dark:border-slate-800 focus-visible:ring-indigo-500"
              />
            </div>

            <div className="flex bg-slate-100/80 dark:bg-slate-950/50 p-1 rounded-xl w-full sm:w-auto h-12">
              <button
                onClick={() => setFilter("all")}
                className={`flex-1 sm:flex-none px-6 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${filter === "all"
                    ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm"
                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50"
                  }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter("false")}
                className={`flex-1 sm:flex-none px-6 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${filter === "false"
                    ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm"
                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50"
                  }`}
              >
                Active
              </button>
              <button
                onClick={() => setFilter("true")}
                className={`flex-1 sm:flex-none px-6 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${filter === "true"
                    ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm"
                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50"
                  }`}
              >
                Done
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 text-indigo-500">
                <Loader2 className="h-10 w-10 animate-spin mb-6" />
                <p className="font-medium">Syncing tasks...</p>
              </div>
            ) : isError ? (
              <div className="text-center py-16 text-red-600 bg-red-50/50 dark:bg-red-900/10 rounded-2xl border border-red-100 dark:border-red-900/20">
                <p className="font-bold text-lg mb-2">Oops! Something went wrong.</p>
                <p className="text-sm">Please refresh the page or try again later.</p>
              </div>
            ) : tasks.length === 0 ? (
              <div className="text-center py-24 px-4 bg-slate-50/50 dark:bg-slate-900/20 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                <div className="bg-indigo-100 dark:bg-indigo-900/30 h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckSquare className="h-10 w-10 text-indigo-500 dark:text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No tasks found here!</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                  {searchTerm || filter !== "all"
                    ? "Try adjusting your search criteria or clear the filters to see more tasks."
                    : "You have a completely clean slate. Time to set some new goals."}
                </p>
              </div>
            ) : (
              <div className="grid gap-3">
                {tasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

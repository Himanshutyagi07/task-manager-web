"use client";

import { useState } from "react";
import { Task } from "@/types";
import { useToggleTask, useDeleteTask, useUpdateTask } from "@/hooks/useTasks";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Edit2, Check, X, Loader2 } from "lucide-react";
import { format } from "date-fns";

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const toggleMutation = useToggleTask();
  const deleteMutation = useDeleteTask();
  const updateMutation = useUpdateTask();

  const handleToggle = () => {
    toggleMutation.mutate(task.id);
  };

  const handleDelete = () => {
    deleteMutation.mutate(task.id);
  };

  const handleUpdate = () => {
    if (editTitle.trim() === "") return;
    if (editTitle === task.title) {
      setIsEditing(false);
      return;
    }
    updateMutation.mutate(
      { id: task.id, title: editTitle },
      {
        onSuccess: () => {
          setIsEditing(false);
        },
      }
    );
  };

  const cancelEdit = () => {
    setEditTitle(task.title);
    setIsEditing(false);
  };

  return (
    <div
      className={`group flex items-center justify-between p-5 rounded-2xl border transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] relative overflow-hidden ${
        task.completed
          ? "bg-slate-50/50 border-slate-200/50 opacity-60 dark:bg-slate-900/20 dark:border-slate-800/50 scale-[0.99]"
          : "bg-white dark:bg-slate-900/80 border-slate-200/80 hover:border-indigo-200 dark:border-slate-800 hover:dark:border-indigo-900/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:hover:shadow-[0_8px_30px_rgba(99,102,241,0.05)] hover:-translate-y-[2px]"
      }`}
    >
      {/* Active Indicator Line */}
      {!task.completed && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}
      <div className="flex items-center space-x-4 flex-1 overflow-hidden">
        <Checkbox
          checked={task.completed}
          onCheckedChange={handleToggle}
          disabled={toggleMutation.isPending}
          className="h-5 w-5 rounded-sm"
        />
        
        {isEditing ? (
          <div className="flex-1 flex items-center gap-2">
            <Input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="h-9 flex-1"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") handleUpdate();
                if (e.key === "Escape") cancelEdit();
              }}
            />
            <Button
              size="icon"
              variant="ghost"
              onClick={handleUpdate}
              disabled={updateMutation.isPending}
              className="text-green-600 hover:text-green-700 hover:bg-green-50"
            >
              {updateMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={cancelEdit}
              disabled={updateMutation.isPending}
              className="text-slate-500 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="flex flex-col overflow-hidden">
            <span
              className={`text-base font-medium truncate ${
                task.completed ? "line-through text-slate-400" : "text-slate-700 dark:text-slate-200"
              }`}
            >
              {task.title}
            </span>
            <span className="text-xs text-slate-400">
              {format(new Date(task.createdAt), "MMM d, yyyy • h:mm a")}
            </span>
          </div>
        )}
      </div>

      {!isEditing && (
        <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {!task.completed && (
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsEditing(true)}
              className="text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
            >
              <Edit2 className="h-4 w-4" />
            </Button>
          )}
          <Button
            size="icon"
            variant="ghost"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            className="text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            {deleteMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </Button>
        </div>
      )}
    </div>
  );
}

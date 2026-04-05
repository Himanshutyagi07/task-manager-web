"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { taskSchema } from "@/schemas";
import { useCreateTask } from "@/hooks/useTasks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Loader2 } from "lucide-react";

export default function CreateTaskForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(taskSchema),
  });

  const createTaskMutation = useCreateTask();

  const onSubmit = (data: any) => {
    createTaskMutation.mutate(data.title, {
      onSuccess: () => {
        reset();
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="relative group w-full mb-2">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl opacity-0 group-hover:opacity-20 transition duration-500 blur-sm"></div>
      <div className="relative flex w-full items-start gap-3 bg-white dark:bg-slate-900 p-2 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 focus-within:border-indigo-500 dark:focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition-all">
        <div className="flex-1">
          <Input
            type="text"
            placeholder="✨ What epic goal will you conquer today?"
            {...register("title")}
            className="h-12 w-full text-base border-0 focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent shadow-none px-4 placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
        </div>
        <Button 
          type="submit" 
          disabled={createTaskMutation.isPending || isSubmitting}
          className="h-12 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg transition-all"
        >
          {createTaskMutation.isPending ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              <Plus className="mr-2 h-5 w-5" />
              Add Task
            </>
          )}
        </Button>
      </div>
      {errors.title && (
        <p className="mt-2 ml-4 text-xs font-medium text-red-500">{errors.title.message as string}</p>
      )}
    </form>
  );
}

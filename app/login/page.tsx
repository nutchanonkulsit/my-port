"use client";

import React from "react";
import { LoginForm } from "@/components/LoginForm";
import { motion } from "framer-motion";

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-50 px-4 py-12 dark:bg-zinc-950 sm:px-6 lg:px-8">
      {/* Background radial gradient for modern dark feel */}
      <div className="absolute inset-0 z-0 hidden bg-[radial-gradient(circle_at_50%_50%,rgba(63,63,70,0.1),rgba(9,9,11,1))] dark:block" />
      
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md space-y-8 rounded-2xl border border-zinc-200 bg-white/50 p-8 shadow-sm backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/50"
      >
        <div className="flex flex-col items-center space-y-2 text-center">
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900 dark:bg-zinc-50"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 text-zinc-50 dark:text-zinc-900"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </motion.div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Welcome back
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Enter your credentials to access your account
          </p>
        </div>

        <LoginForm />

        <div className="text-center text-sm">
          <span className="text-zinc-500 dark:text-zinc-400">
            Don't have an account?{" "}
          </span>
          <a href="#" className="font-medium text-zinc-900 underline underline-offset-4 hover:text-zinc-800 dark:text-zinc-50 dark:hover:text-zinc-200">
            Sign up for free
          </a>
        </div>
      </motion.div>
    </div>
  );
}

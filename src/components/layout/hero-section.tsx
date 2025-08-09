"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, BookOpen, Users, Award } from "lucide-react"
import { motion } from "framer-motion"
import { brandVoice } from "@/lib/brand-system"

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-background text-foreground flex flex-col justify-center overflow-hidden">
      {/* Minimalist Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-50 to-background">
        {/* Single subtle accent element */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-32 h-32 bg-primary/5 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-8"
          >
            <BookOpen className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">New: {brandVoice.values[0]} Available</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-8 text-balance"
          >
            {brandVoice.taglines.primary.split(" ").map((word, index) => (
              <span key={index} className={word === "AI" ? "text-primary" : ""}>
                {word}{" "}
              </span>
            ))}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto leading-relaxed mb-12"
          >
            {brandVoice.taglines.secondary}. Learn through {brandVoice.values.slice(0, 3).join(", ").toLowerCase()}, and achieve real career transformation with our proven approach.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <Button size="xl" className="group shadow-lg hover:shadow-xl transition-all duration-300">
              {brandVoice.ctas.primary}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="xl" variant="outline" className="border-neutral-300 text-neutral-600 hover:bg-neutral-50">
              <Play className="mr-2 w-5 h-5" />
              {brandVoice.ctas.video}
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-16 border-t border-neutral-200"
          >
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <BookOpen className="w-6 h-6 text-primary mr-2" />
                <span className="text-3xl font-bold text-foreground">50+</span>
              </div>
              <p className="text-neutral-600">AI Courses</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Users className="w-6 h-6 text-success mr-2" />
                <span className="text-3xl font-bold text-foreground">10k+</span>
              </div>
              <p className="text-neutral-600">Students</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Award className="w-6 h-6 text-warning mr-2" />
                <span className="text-3xl font-bold text-foreground">95%</span>
              </div>
              <p className="text-neutral-600">Success Rate</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* AI Dashboard Mockup */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="relative mt-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-card border border-neutral-200 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 bg-neutral-300 rounded-full" />
              <div className="w-3 h-3 bg-neutral-300 rounded-full" />
              <div className="w-3 h-3 bg-success rounded-full" />
              <span className="ml-4 text-sm text-neutral-500">AI Learning Dashboard</span>
            </div>
            
            {/* Clean Dashboard Content */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="text-foreground font-semibold">Current Progress</div>
                <div className="text-primary text-sm font-medium">75% Complete</div>
              </div>
              
              <div className="w-full bg-neutral-200 rounded-full h-2">
                <motion.div 
                  className="bg-primary h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "75%" }}
                  transition={{ duration: 2, delay: 1.5 }}
                />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
                  <div className="text-primary text-sm mb-1 font-medium">Neural Networks</div>
                  <div className="text-foreground font-semibold">Advanced</div>
                </div>
                <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
                  <div className="text-success text-sm mb-1 font-medium">Deep Learning</div>
                  <div className="text-foreground font-semibold">Intermediate</div>
                </div>
                <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
                  <div className="text-warning text-sm mb-1 font-medium">Computer Vision</div>
                  <div className="text-foreground font-semibold">Beginner</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
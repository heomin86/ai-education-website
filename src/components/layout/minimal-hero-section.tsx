"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import { motion } from "framer-motion"

export function MinimalHeroSection() {
  return (
    <section className="py-24 lg:py-32 bg-neutral-50">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center space-y-8">
          {/* Simple status badge */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 bg-white border border-neutral-200 rounded-full px-4 py-2"
          >
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            <span className="text-sm text-neutral-600">New: AI Fundamentals Course Available</span>
          </motion.div>

          {/* Clean, focused headline */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-neutral-900 leading-tight"
          >
            Learn AI Through{" "}
            <span className="text-blue-600">Hands-On Practice</span>
          </motion.h1>

          {/* Clear value proposition */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-neutral-600 max-w-2xl mx-auto leading-relaxed"
          >
            Master artificial intelligence with interactive courses, real projects, 
            and personalized learning paths designed for practical application.
          </motion.p>

          {/* Single primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 h-auto font-medium"
            >
              Start Learning Free
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            
            <Button 
              variant="ghost" 
              size="lg"
              className="text-neutral-600 hover:text-neutral-900 px-8 py-3 h-auto"
            >
              <Play className="mr-2 w-4 h-4" />
              Watch Demo
            </Button>
          </motion.div>

          {/* Simplified stats */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-8 justify-center items-center pt-12 mt-12 border-t border-neutral-200"
          >
            <div className="text-center">
              <div className="text-2xl font-semibold text-neutral-900">50+</div>
              <div className="text-sm text-neutral-600">AI Courses</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-neutral-900">10,000+</div>
              <div className="text-sm text-neutral-600">Students</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-neutral-900">95%</div>
              <div className="text-sm text-neutral-600">Success Rate</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Clean learning dashboard preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-16 px-6"
      >
        <div className="max-w-3xl mx-auto">
          <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-sm">
            {/* Dashboard header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-medium text-neutral-900">Learning Progress</h3>
              <span className="text-sm text-neutral-500">3 of 4 modules complete</span>
            </div>
            
            {/* Clean progress bar */}
            <div className="w-full bg-neutral-100 rounded-full h-2 mb-6">
              <motion.div 
                className="bg-blue-600 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: "75%" }}
                transition={{ duration: 1.5, delay: 1 }}
              />
            </div>
            
            {/* Module list */}
            <div className="space-y-3">
              {[
                { title: "Neural Networks Fundamentals", completed: true, duration: "2h 30m" },
                { title: "Deep Learning Applications", completed: true, duration: "3h 15m" },
                { title: "Computer Vision Basics", completed: true, duration: "2h 45m" },
                { title: "Natural Language Processing", completed: false, duration: "3h 00m" },
              ].map((module, index) => (
                <motion.div
                  key={module.title}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                  className="flex items-center gap-3 p-3 bg-neutral-50 rounded-lg"
                >
                  <div className={`w-2 h-2 rounded-full ${
                    module.completed ? 'bg-green-500' : 'bg-neutral-300'
                  }`} />
                  <span className="text-neutral-900 flex-1">{module.title}</span>
                  <span className="text-sm text-neutral-500">{module.duration}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
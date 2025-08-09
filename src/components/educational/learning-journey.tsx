"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { 
  BookOpen, 
  Code, 
  Brain, 
  Trophy, 
  Users, 
  ArrowRight, 
  CheckCircle,
  Play,
  Lightbulb
} from "lucide-react"
import { cn } from "@/lib/utils"

interface JourneyStep {
  id: number
  title: string
  description: string
  icon: any
  duration: string
  progress: number
  status: 'completed' | 'current' | 'upcoming'
  skills: string[]
  color: string
}

const journeySteps: JourneyStep[] = [
  {
    id: 1,
    title: "AI Foundations",
    description: "Build your understanding of core AI concepts and mathematical foundations",
    icon: BookOpen,
    duration: "2-3 weeks",
    progress: 100,
    status: 'completed',
    skills: ["Linear Algebra", "Statistics", "Python Basics"],
    color: "text-success"
  },
  {
    id: 2,
    title: "Machine Learning",
    description: "Master supervised and unsupervised learning algorithms",
    icon: Brain,
    duration: "4-6 weeks", 
    progress: 75,
    status: 'current',
    skills: ["Regression", "Classification", "Clustering"],
    color: "text-primary"
  },
  {
    id: 3,
    title: "Deep Learning",
    description: "Dive into neural networks and advanced architectures",
    icon: Code,
    duration: "6-8 weeks",
    progress: 0,
    status: 'upcoming',
    skills: ["Neural Networks", "CNNs", "RNNs"],
    color: "text-neutral-400"
  },
  {
    id: 4,
    title: "Specialization",
    description: "Choose your path: Computer Vision, NLP, or Reinforcement Learning",
    icon: Lightbulb,
    duration: "8-12 weeks",
    progress: 0,
    status: 'upcoming',
    skills: ["Domain Expertise", "Advanced Projects"],
    color: "text-neutral-400"
  },
  {
    id: 5,
    title: "Real-World Application",
    description: "Build and deploy production-ready AI systems",
    icon: Trophy,
    duration: "4-6 weeks",
    progress: 0,
    status: 'upcoming',
    skills: ["MLOps", "Deployment", "Portfolio"],
    color: "text-neutral-400"
  }
]

export function LearningJourney() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Your AI Learning{" "}
            <span className="text-primary">Journey</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-neutral-600 max-w-2xl mx-auto"
          >
            Follow our carefully crafted path from AI beginner to expert. 
            Each step builds upon the previous, ensuring solid foundations and practical skills.
          </motion.p>
        </div>

        {/* Journey Visualization */}
        <div className="relative max-w-4xl mx-auto">
          {/* Connection Line */}
          <div className="absolute left-8 top-16 bottom-16 w-0.5 bg-neutral-200 hidden md:block">
            <motion.div
              className="absolute top-0 left-0 w-full bg-primary origin-top"
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 0.4 } : {}}
              transition={{ duration: 2, delay: 0.5 }}
            />
          </div>

          {/* Journey Steps */}
          <div className="space-y-12">
            {journeySteps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative flex items-start gap-6"
              >
                {/* Step Icon */}
                <div className={cn(
                  "relative z-10 flex items-center justify-center w-16 h-16 rounded-full border-4 border-background shadow-lg transition-all duration-300",
                  step.status === 'completed' && "bg-success text-white",
                  step.status === 'current' && "bg-primary text-white animate-pulse",
                  step.status === 'upcoming' && "bg-neutral-100 text-neutral-400"
                )}>
                  {step.status === 'completed' ? (
                    <CheckCircle className="w-8 h-8" />
                  ) : (
                    <step.icon className="w-8 h-8" />
                  )}
                </div>

                {/* Step Content */}
                <div className="flex-1 bg-card border border-neutral-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {step.title}
                      </h3>
                      <p className="text-neutral-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                    <div className="text-right text-sm text-neutral-500">
                      <div className="font-medium">{step.duration}</div>
                      {step.status === 'current' && (
                        <div className="text-primary font-semibold mt-1">
                          {step.progress}% Complete
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  {step.status === 'current' && (
                    <div className="mb-4">
                      <div className="w-full bg-neutral-200 rounded-full h-2 mb-2">
                        <motion.div
                          className="bg-primary h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${step.progress}%` } : {}}
                          transition={{ duration: 1.5, delay: index * 0.2 + 1 }}
                        />
                      </div>
                      <div className="text-xs text-neutral-500">
                        Keep going! You're making great progress.
                      </div>
                    </div>
                  )}

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {step.skills.map((skill) => (
                      <span
                        key={skill}
                        className={cn(
                          "px-3 py-1 rounded-full text-xs font-medium transition-colors",
                          step.status === 'completed' && "bg-success/10 text-success",
                          step.status === 'current' && "bg-primary/10 text-primary",
                          step.status === 'upcoming' && "bg-neutral-100 text-neutral-500"
                        )}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Action Button */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-neutral-500">
                      <Users className="w-4 h-4" />
                      <span>Join 1,200+ learners</span>
                    </div>
                    
                    {step.status === 'completed' && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 text-success font-medium text-sm hover:text-success/80 transition-colors"
                      >
                        Review Materials
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    )}
                    
                    {step.status === 'current' && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
                      >
                        <Play className="w-4 h-4" />
                        Continue Learning
                      </motion.button>
                    )}
                    
                    {step.status === 'upcoming' && (
                      <button className="flex items-center gap-2 text-neutral-400 font-medium text-sm cursor-not-allowed">
                        Coming Soon
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Journey Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
        >
          <div className="bg-card border border-neutral-200 rounded-2xl p-6">
            <div className="text-3xl font-bold text-primary mb-2">24-36</div>
            <div className="text-neutral-600">Weeks to Complete</div>
          </div>
          <div className="bg-card border border-neutral-200 rounded-2xl p-6">
            <div className="text-3xl font-bold text-success mb-2">15+</div>
            <div className="text-neutral-600">Hands-on Projects</div>
          </div>
          <div className="bg-card border border-neutral-200 rounded-2xl p-6">
            <div className="text-3xl font-bold text-warning mb-2">95%</div>
            <div className="text-neutral-600">Job Placement Rate</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
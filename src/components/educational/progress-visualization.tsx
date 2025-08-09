"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { 
  Brain, 
  CheckCircle, 
  Lock, 
  Star, 
  Trophy, 
  Target,
  ArrowRight,
  Play,
  Clock,
  TrendingUp
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Milestone {
  id: number
  title: string
  description: string
  status: 'completed' | 'current' | 'locked'
  progress: number
  skills: string[]
  timeEstimate: string
  reward: string
  prerequisites?: number[]
}

const milestones: Milestone[] = [
  {
    id: 1,
    title: "Foundation Builder",
    description: "Master the mathematical foundations and basic concepts of AI",
    status: 'completed',
    progress: 100,
    skills: ["Linear Algebra", "Statistics", "Python Programming"],
    timeEstimate: "3-4 weeks",
    reward: "AI Foundations Certificate",
    prerequisites: []
  },
  {
    id: 2,
    title: "Algorithm Explorer",
    description: "Learn core machine learning algorithms and when to use them",
    status: 'completed',
    progress: 100,
    skills: ["Supervised Learning", "Unsupervised Learning", "Model Evaluation"],
    timeEstimate: "4-5 weeks", 
    reward: "ML Practitioner Badge",
    prerequisites: [1]
  },
  {
    id: 3,
    title: "Neural Network Architect",
    description: "Design and build neural networks for complex problems",
    status: 'current',
    progress: 65,
    skills: ["Deep Learning", "Neural Architecture", "Backpropagation"],
    timeEstimate: "6-8 weeks",
    reward: "Deep Learning Specialist",
    prerequisites: [1, 2]
  },
  {
    id: 4,
    title: "Domain Specialist",
    description: "Specialize in Computer Vision, NLP, or Reinforcement Learning",
    status: 'locked',
    progress: 0,
    skills: ["Specialized Applications", "Advanced Techniques", "Research Methods"],
    timeEstimate: "8-10 weeks",
    reward: "AI Domain Expert",
    prerequisites: [1, 2, 3]
  },
  {
    id: 5,
    title: "Production Engineer",
    description: "Deploy, scale, and maintain AI systems in production",
    status: 'locked',
    progress: 0,
    skills: ["MLOps", "System Design", "Production Deployment"],
    timeEstimate: "4-6 weeks",
    reward: "AI Engineer Certification",
    prerequisites: [1, 2, 3, 4]
  }
]

export function ProgressVisualization() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedMilestone, setSelectedMilestone] = useState<number | null>(null)

  const totalProgress = milestones.reduce((acc, milestone) => acc + milestone.progress, 0) / milestones.length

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
            Track Your{" "}
            <span className="text-primary">Progress</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-neutral-600 max-w-2xl mx-auto"
          >
            Visualize your learning journey with clear milestones, skill progression, 
            and achievement rewards that keep you motivated.
          </motion.p>
        </div>

        {/* Overall Progress Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-card border border-neutral-200 rounded-2xl p-8 mb-12 shadow-lg"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Overall Progress */}
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="hsl(var(--neutral-200))"
                    strokeWidth="12"
                  />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 54}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 54 }}
                    animate={isInView ? { 
                      strokeDashoffset: 2 * Math.PI * 54 * (1 - totalProgress / 100) 
                    } : {}}
                    transition={{ duration: 2, delay: 0.5 }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-2xl font-bold text-primary">{Math.round(totalProgress)}%</span>
                  <span className="text-xs text-neutral-600">Complete</span>
                </div>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Overall Progress</h3>
              <p className="text-sm text-neutral-600">AI Mastery Journey</p>
            </div>

            {/* Current Streak */}
            <div className="text-center">
              <div className="flex items-center justify-center w-32 h-32 bg-success/10 rounded-full mx-auto mb-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-success">23</div>
                  <div className="text-xs text-success font-medium">Days</div>
                </div>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Learning Streak</h3>
              <p className="text-sm text-neutral-600">Keep it going!</p>
            </div>

            {/* Skills Mastered */}
            <div className="text-center">
              <div className="flex items-center justify-center w-32 h-32 bg-warning/10 rounded-full mx-auto mb-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-warning">8</div>
                  <div className="text-xs text-warning font-medium">Skills</div>
                </div>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Skills Mastered</h3>
              <p className="text-sm text-neutral-600">Out of 15 total</p>
            </div>
          </div>
        </motion.div>

        {/* Milestone Journey */}
        <div className="relative max-w-4xl mx-auto">
          {/* Connection Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-neutral-200 hidden md:block">
            <motion.div
              className="absolute top-0 left-0 w-full bg-primary origin-top"
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 0.5 } : {}}
              transition={{ duration: 2, delay: 1 }}
            />
          </div>

          {/* Milestones */}
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.id}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
                className={cn(
                  "relative flex items-start gap-6 cursor-pointer",
                  selectedMilestone === milestone.id && "transform scale-105"
                )}
                onClick={() => setSelectedMilestone(selectedMilestone === milestone.id ? null : milestone.id)}
              >
                {/* Milestone Icon */}
                <div className={cn(
                  "relative z-10 flex items-center justify-center w-16 h-16 rounded-full border-4 border-background shadow-lg transition-all duration-300",
                  milestone.status === 'completed' && "bg-success text-white",
                  milestone.status === 'current' && "bg-primary text-white animate-pulse",
                  milestone.status === 'locked' && "bg-neutral-100 text-neutral-400"
                )}>
                  {milestone.status === 'completed' && <CheckCircle className="w-8 h-8" />}
                  {milestone.status === 'current' && <Target className="w-8 h-8" />}
                  {milestone.status === 'locked' && <Lock className="w-8 h-8" />}
                </div>

                {/* Milestone Content */}
                <div className={cn(
                  "flex-1 bg-card border border-neutral-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300",
                  milestone.status === 'current' && "border-primary/30 bg-primary/5",
                  selectedMilestone === milestone.id && "ring-2 ring-primary/20"
                )}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-foreground">
                          {milestone.title}
                        </h3>
                        {milestone.status === 'completed' && (
                          <Trophy className="w-5 h-5 text-warning" />
                        )}
                      </div>
                      <p className="text-neutral-600 leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                    
                    <div className="text-right text-sm">
                      <div className="flex items-center gap-1 text-neutral-500 mb-1">
                        <Clock className="w-4 h-4" />
                        <span>{milestone.timeEstimate}</span>
                      </div>
                      {milestone.status === 'current' && (
                        <div className="text-primary font-semibold">
                          {milestone.progress}% Complete
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  {milestone.status === 'current' && (
                    <div className="mb-4">
                      <div className="w-full bg-neutral-200 rounded-full h-2 mb-2">
                        <motion.div
                          className="bg-primary h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${milestone.progress}%` } : {}}
                          transition={{ duration: 1.5, delay: index * 0.2 + 1.5 }}
                        />
                      </div>
                      <div className="text-xs text-neutral-500">
                        You're making excellent progress! Keep going.
                      </div>
                    </div>
                  )}

                  {/* Skills Preview */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {milestone.skills.map((skill) => (
                      <span
                        key={skill}
                        className={cn(
                          "px-3 py-1 rounded-full text-xs font-medium transition-colors",
                          milestone.status === 'completed' && "bg-success/10 text-success",
                          milestone.status === 'current' && "bg-primary/10 text-primary",
                          milestone.status === 'locked' && "bg-neutral-100 text-neutral-500"
                        )}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Reward & Action */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm">
                      <Star className={cn(
                        "w-4 h-4",
                        milestone.status === 'completed' && "text-warning",
                        milestone.status === 'current' && "text-primary",
                        milestone.status === 'locked' && "text-neutral-400"
                      )} />
                      <span className="text-neutral-600">Reward: {milestone.reward}</span>
                    </div>

                    {milestone.status === 'completed' && (
                      <button className="flex items-center gap-2 text-success font-medium text-sm hover:text-success/80 transition-colors">
                        <Trophy className="w-4 h-4" />
                        View Certificate
                      </button>
                    )}

                    {milestone.status === 'current' && (
                      <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors">
                        <Play className="w-4 h-4" />
                        Continue
                      </button>
                    )}

                    {milestone.status === 'locked' && (
                      <div className="flex items-center gap-2 text-neutral-400 text-sm">
                        <Lock className="w-4 h-4" />
                        Complete previous milestones
                      </div>
                    )}
                  </div>

                  {/* Expanded Details */}
                  {selectedMilestone === milestone.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-6 pt-6 border-t border-neutral-200"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-medium text-foreground mb-3">Learning Objectives</h4>
                          <ul className="space-y-2">
                            {milestone.skills.map((skill, i) => (
                              <li key={i} className="flex items-center gap-2 text-sm text-neutral-600">
                                <CheckCircle className="w-4 h-4 text-success" />
                                <span>Master {skill}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-foreground mb-3">Next Steps</h4>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-neutral-600">
                              <TrendingUp className="w-4 h-4 text-primary" />
                              <span>Complete 3 hands-on projects</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-neutral-600">
                              <Brain className="w-4 h-4 text-primary" />
                              <span>Pass milestone assessment</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-neutral-600">
                              <Trophy className="w-4 h-4 text-warning" />
                              <span>Earn {milestone.reward}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Motivation Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 2 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary/10 to-success/10 border border-primary/20 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              You're on an Amazing Journey! 🚀
            </h3>
            <p className="text-neutral-600 mb-6 max-w-2xl mx-auto">
              Every expert was once a beginner. You've already come so far, and the best is yet to come. 
              Keep building, keep learning, and keep pushing forward.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                <Play className="w-5 h-5" />
                Continue Learning
              </button>
              <button className="flex items-center gap-2 border border-neutral-300 text-neutral-700 px-6 py-3 rounded-lg font-medium hover:bg-neutral-50 transition-colors">
                <Trophy className="w-5 h-5" />
                View All Achievements
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
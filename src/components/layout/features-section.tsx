"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Brain, 
  Code, 
  Zap, 
  Users, 
  BookOpen, 
  Trophy, 
  ArrowRight,
  Target,
  Lightbulb
} from "lucide-react"
import { cn } from "@/lib/utils"

const features = [
  {
    icon: Target,
    title: "Personalized Learning Paths",
    description: "AI-powered recommendations that adapt to your learning style, pace, and career goals for maximum effectiveness.",
    color: "text-primary",
    bgColor: "bg-primary/10",
    story: "Follow a journey tailored just for you",
    benefit: "3x faster skill acquisition"
  },
  {
    icon: Code,
    title: "Real-World Projects",
    description: "Build production-ready AI systems with step-by-step guidance, from concept to deployment.",
    color: "text-success",
    bgColor: "bg-success/10",
    story: "Create portfolio-worthy applications",
    benefit: "Industry-ready experience"
  },
  {
    icon: Lightbulb,
    title: "Interactive Visualizations",
    description: "Complex AI concepts made simple through interactive demos, simulations, and visual explanations.",
    color: "text-warning",
    bgColor: "bg-warning/10",
    story: "See algorithms come to life",
    benefit: "95% concept retention rate"
  },
  {
    icon: Users,
    title: "Expert Mentorship",
    description: "Get guidance from industry professionals working at top tech companies and AI research labs.",
    color: "text-primary",
    bgColor: "bg-primary/10",
    story: "Learn from the best in the field",
    benefit: "Direct access to experts"
  },
  {
    icon: Brain,
    title: "Progressive Mastery",
    description: "Structured curriculum that builds knowledge systematically, from foundations to advanced applications.",
    color: "text-success",
    bgColor: "bg-success/10",
    story: "Build unshakeable foundations",
    benefit: "Zero knowledge gaps"
  },
  {
    icon: Trophy,
    title: "Career Transformation",
    description: "Industry-recognized certifications and job placement support to accelerate your AI career.",
    color: "text-warning",
    bgColor: "bg-warning/10",
    story: "Land your dream AI role",
    benefit: "95% job placement rate"
  },
]

export function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 bg-neutral-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Your AI Learning{" "}
            <span className="text-primary">Advantage</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-neutral-600 max-w-2xl mx-auto"
          >
            Experience the difference with our proven approach to AI education. 
            Every feature is designed to accelerate your journey from beginner to expert.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-neutral-200 hover:border-neutral-300 h-full overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                  <feature.icon className="w-full h-full" />
                </div>

                {/* Icon */}
                <div className={cn(
                  "inline-flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-sm",
                  feature.bgColor
                )}>
                  <feature.icon className={cn("w-7 h-7", feature.color)} />
                </div>

                {/* Story Hook */}
                <div className="text-sm font-medium text-primary/80 mb-2 uppercase tracking-wide">
                  {feature.story}
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed mb-4">
                  {feature.description}
                </p>

                {/* Benefit Badge */}
                <div className="flex items-center justify-between">
                  <span className={cn(
                    "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold",
                    feature.bgColor,
                    feature.color
                  )}>
                    {feature.benefit}
                  </span>
                  <ArrowRight className="w-5 h-5 text-neutral-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>

                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Success Stories Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="bg-card border border-neutral-200 rounded-2xl p-8 max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">92%</div>
                <div className="text-neutral-600">Career Advancement</div>
                <div className="text-xs text-neutral-500 mt-1">Within 6 months</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-success mb-2">$85K</div>
                <div className="text-neutral-600">Average Salary Increase</div>
                <div className="text-xs text-neutral-500 mt-1">For graduates</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-warning mb-2">15K+</div>
                <div className="text-neutral-600">Success Stories</div>
                <div className="text-xs text-neutral-500 mt-1">And counting</div>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 mt-8 group"
            >
              Start Your Success Story
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform inline" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
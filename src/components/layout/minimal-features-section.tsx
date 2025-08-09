"use client"

import { motion } from "framer-motion"
import { Brain, Code, Users, BookOpen, Trophy, Zap } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI-Powered Learning",
    description: "Personalized learning paths that adapt to your pace and learning style.",
  },
  {
    icon: Code,
    title: "Hands-On Projects",
    description: "Build real-world AI applications with guided projects and coding practice.",
  },
  {
    icon: Users,
    title: "Expert Community",
    description: "Learn from industry experts and connect with fellow AI practitioners.",
  },
  {
    icon: BookOpen,
    title: "Comprehensive Curriculum",
    description: "From fundamentals to advanced topics, covering everything you need to know.",
  },
  {
    icon: Trophy,
    title: "Industry Certification",
    description: "Earn recognized certificates that validate your AI skills and expertise.",
  },
  {
    icon: Zap,
    title: "Interactive Learning",
    description: "Engage with dynamic content, quizzes, and hands-on simulations.",
  },
]

export function MinimalFeaturesSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl lg:text-4xl font-semibold text-neutral-900 mb-4"
          >
            Why Choose Our Platform?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-neutral-600 max-w-2xl mx-auto"
          >
            Discover the features that make our AI education platform effective for learners
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="p-6 bg-white border border-neutral-200 rounded-lg hover:border-neutral-300 transition-colors h-full">
                {/* Simple icon */}
                <div className="inline-flex items-center justify-center w-10 h-10 bg-blue-50 rounded-lg mb-4 group-hover:bg-blue-100 transition-colors">
                  <feature.icon className="w-5 h-5 text-blue-600" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-medium text-neutral-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Simple CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-neutral-600 mb-6">
            Ready to start your AI learning journey?
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
            Explore All Features
          </button>
        </motion.div>
      </div>
    </section>
  )
}
"use client"

import { motion, useInView, AnimatePresence } from "framer-motion"
import { useRef, useState } from "react"
import { 
  Brain, 
  Play, 
  Pause, 
  RotateCcw, 
  ArrowRight,
  Lightbulb,
  Target,
  CheckCircle,
  Zap
} from "lucide-react"
import { cn } from "@/lib/utils"

interface DemoStep {
  id: number
  title: string
  description: string
  visual: string
  code?: string
  result: string
}

const demoSteps: DemoStep[] = [
  {
    id: 1,
    title: "Data Input",
    description: "Feed training data into the neural network",
    visual: "🔢",
    code: "model.fit(X_train, y_train)",
    result: "Processing 10,000 samples..."
  },
  {
    id: 2,
    title: "Learning",
    description: "The AI adjusts weights to minimize error",
    visual: "🧠",
    code: "optimizer.step()",
    result: "Loss: 0.23 → 0.18 → 0.12"
  },
  {
    id: 3,
    title: "Validation",
    description: "Test the model on unseen data",
    visual: "✅",
    code: "accuracy = model.evaluate(X_test, y_test)",
    result: "Accuracy: 94.7%"
  },
  {
    id: 4,
    title: "Prediction",
    description: "Make predictions on new data",
    visual: "🎯",
    code: "prediction = model.predict(new_data)",
    result: "Classification: 'Cat' (confidence: 96%)"
  }
]

export function InteractiveDemo() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  const startDemo = () => {
    setIsPlaying(true)
    setCurrentStep(0)
    setCompletedSteps([])
    
    const runStep = (stepIndex: number) => {
      if (stepIndex >= demoSteps.length) {
        setIsPlaying(false)
        return
      }
      
      setCurrentStep(stepIndex)
      
      setTimeout(() => {
        setCompletedSteps(prev => [...prev, stepIndex])
        setTimeout(() => {
          if (isPlaying) {
            runStep(stepIndex + 1)
          }
        }, 500)
      }, 2000)
    }
    
    runStep(0)
  }

  const stopDemo = () => {
    setIsPlaying(false)
  }

  const resetDemo = () => {
    setIsPlaying(false)
    setCurrentStep(0)
    setCompletedSteps([])
  }

  return (
    <section ref={ref} className="py-24 bg-neutral-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            See AI{" "}
            <span className="text-primary">In Action</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-neutral-600 max-w-2xl mx-auto mb-8"
          >
            Watch how machine learning works step-by-step. 
            This interactive demo shows the training process in real-time.
          </motion.p>

          {/* Demo Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center gap-4 mb-12"
          >
            <button
              onClick={isPlaying ? stopDemo : startDemo}
              disabled={completedSteps.length === demoSteps.length && !isPlaying}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300",
                isPlaying 
                  ? "bg-warning text-white hover:bg-warning/90" 
                  : "bg-primary text-white hover:bg-primary/90",
                completedSteps.length === demoSteps.length && !isPlaying && "bg-success"
              )}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-5 h-5" />
                  Pause Demo
                </>
              ) : completedSteps.length === demoSteps.length ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Demo Complete!
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  Start Demo
                </>
              )}
            </button>
            
            <button
              onClick={resetDemo}
              className="flex items-center gap-2 border border-neutral-300 text-neutral-700 px-6 py-3 rounded-lg font-medium hover:bg-neutral-50 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              Reset
            </button>
          </motion.div>
        </div>

        {/* Demo Visualization */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-neutral-200 rounded-2xl p-8 shadow-lg">
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-neutral-700">Training Progress</span>
                <span className="text-sm text-primary font-semibold">
                  {Math.round((completedSteps.length / demoSteps.length) * 100)}%
                </span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-2">
                <motion.div
                  className="bg-primary h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(completedSteps.length / demoSteps.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Demo Steps */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {demoSteps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={cn(
                    "relative bg-neutral-50 border-2 rounded-xl p-6 transition-all duration-500",
                    currentStep === index && isPlaying && "border-primary bg-primary/5 scale-105",
                    completedSteps.includes(index) && "border-success bg-success/5",
                    currentStep < index && !completedSteps.includes(index) && "border-neutral-200 opacity-60"
                  )}
                >
                  {/* Step Number */}
                  <div className={cn(
                    "absolute -top-3 -left-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors",
                    currentStep === index && isPlaying && "bg-primary text-white",
                    completedSteps.includes(index) && "bg-success text-white",
                    currentStep < index && !completedSteps.includes(index) && "bg-neutral-300 text-neutral-600"
                  )}>
                    {completedSteps.includes(index) ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : (
                      step.id
                    )}
                  </div>

                  {/* Visual Element */}
                  <div className="text-center mb-4">
                    <div className={cn(
                      "text-4xl mb-3 transition-all duration-500",
                      currentStep === index && isPlaying && "animate-pulse scale-110"
                    )}>
                      {step.visual}
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Code Preview */}
                  {step.code && (
                    <div className="bg-neutral-900 text-neutral-100 rounded-lg p-3 mb-4">
                      <code className="text-xs font-mono">
                        {step.code}
                      </code>
                    </div>
                  )}

                  {/* Result Display */}
                  <AnimatePresence>
                    {(currentStep === index && isPlaying) || completedSteps.includes(index) ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-white border border-neutral-200 rounded-lg p-3"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Zap className="w-4 h-4 text-primary" />
                          <span className="text-xs font-medium text-neutral-700">Output:</span>
                        </div>
                        <div className="text-sm text-neutral-600 font-mono">
                          {step.result}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  {/* Active Step Indicator */}
                  {currentStep === index && isPlaying && (
                    <motion.div
                      className="absolute inset-0 border-2 border-primary rounded-xl"
                      animate={{
                        opacity: [0.3, 0.7, 0.3],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  )}
                </motion.div>
              ))}
            </div>

            {/* Learning Insights */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-12 bg-gradient-to-r from-primary/10 to-success/10 border border-primary/20 rounded-xl p-6"
            >
              <div className="flex items-start gap-4">
                <Lightbulb className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-2">
                    What You Just Learned
                  </h4>
                  <ul className="space-y-2 text-sm text-neutral-600">
                    <li className="flex items-start gap-2">
                      <Target className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                      <span>How neural networks learn from data through iterative training</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Target className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                      <span>The importance of validation to prevent overfitting</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Target className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                      <span>How trained models make predictions on new, unseen data</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Next Steps */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-8 text-center"
            >
              <h4 className="font-semibold text-foreground mb-4">
                Ready to Build Your Own AI Model?
              </h4>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  <Brain className="w-5 h-5" />
                  Try Hands-On Lab
                </button>
                <button className="flex items-center justify-center gap-2 border border-neutral-300 text-neutral-700 px-6 py-3 rounded-lg font-medium hover:bg-neutral-50 transition-colors">
                  Learn the Theory
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
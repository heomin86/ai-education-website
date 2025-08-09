"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { 
  Clock, 
  Users, 
  Star, 
  ArrowRight, 
  BookOpen, 
  TrendingUp,
  Award,
  CheckCircle
} from "lucide-react"
import { cn } from "@/lib/utils"

const courses = [
  {
    id: 1,
    title: "AI Fundamentals",
    description: "Master the mathematical foundations and core concepts that power modern AI systems.",
    level: "Beginner",
    duration: "8 weeks",
    students: "12,450",
    rating: 4.9,
    technologies: ["Python", "NumPy", "Pandas"],
    levelColor: "bg-success",
    levelText: "text-success",
    featured: false,
    outcomes: ["Build first ML model", "Understand AI ethics", "Career transition ready"],
    nextStep: "Deep Learning Mastery",
    difficulty: 1,
    projects: 3
  },
  {
    id: 2,
    title: "Deep Learning Mastery",
    description: "Design and train sophisticated neural networks for complex real-world problems.",
    level: "Advanced",
    duration: "12 weeks",
    students: "8,320",
    rating: 4.8,
    technologies: ["PyTorch", "TensorFlow", "CUDA"],
    levelColor: "bg-primary",
    levelText: "text-primary",
    featured: true,
    outcomes: ["Neural architecture design", "GPU optimization", "Research-level skills"],
    nextStep: "Computer Vision",
    difficulty: 4,
    projects: 5
  },
  {
    id: 3,
    title: "Computer Vision",
    description: "Build AI systems that can see, analyze, and understand visual content like humans.",
    level: "Intermediate",
    duration: "10 weeks",
    students: "6,890",
    rating: 4.7,
    technologies: ["OpenCV", "YOLO", "Detectron2"],
    levelColor: "bg-warning",
    levelText: "text-warning",
    featured: false,
    outcomes: ["Object detection systems", "Image classification", "Autonomous vision"],
    nextStep: "MLOps & Production AI",
    difficulty: 3,
    projects: 4
  },
  {
    id: 4,
    title: "Natural Language Processing",
    description: "Create AI that understands, processes, and generates human language naturally.",
    level: "Intermediate",
    duration: "10 weeks",
    students: "5,670",
    rating: 4.8,
    technologies: ["Transformers", "BERT", "GPT"],
    levelColor: "bg-warning",
    levelText: "text-warning",
    featured: false,
    outcomes: ["Chatbot development", "Sentiment analysis", "Language translation"],
    nextStep: "MLOps & Production AI",
    difficulty: 3,
    projects: 4
  },
  {
    id: 5,
    title: "AI for Business",
    description: "Transform organizations with practical AI implementations and strategic planning.",
    level: "Beginner",
    duration: "6 weeks",
    students: "9,240",
    rating: 4.6,
    technologies: ["AutoML", "Azure AI", "Business Intelligence"],
    levelColor: "bg-success",
    levelText: "text-success",
    featured: false,
    outcomes: ["AI strategy framework", "ROI optimization", "Team leadership"],
    nextStep: "AI Fundamentals",
    difficulty: 2,
    projects: 2
  },
  {
    id: 6,
    title: "MLOps & Production AI",
    description: "Deploy, scale, and maintain AI systems in production with enterprise reliability.",
    level: "Advanced",
    duration: "8 weeks",
    students: "4,120",
    rating: 4.9,
    technologies: ["Docker", "Kubernetes", "MLflow"],
    levelColor: "bg-primary",
    levelText: "text-primary",
    featured: true,
    outcomes: ["Production deployment", "Model monitoring", "Scalable architecture"],
    nextStep: "Career Ready",
    difficulty: 4,
    projects: 3
  },
]

export function CoursesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Your AI Career{" "}
            <span className="text-primary">Pathway</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-neutral-600 max-w-2xl mx-auto"
          >
            Choose your specialization and follow a proven learning path. 
            Each course connects to build comprehensive AI expertise.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className={cn(
                "bg-card rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-neutral-200 hover:border-neutral-300 overflow-hidden h-full",
                course.featured && "ring-2 ring-primary/20 scale-105"
              )}>
                {/* Featured Badge */}
                {course.featured && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                      ⭐ Most Popular
                    </span>
                  </div>
                )}

                {/* Course Visual Header */}
                <div className="relative h-48 bg-gradient-to-br from-neutral-100 to-neutral-200 overflow-hidden">
                  {/* Difficulty Visualization */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="grid grid-cols-5 gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div
                          key={i}
                          className={cn(
                            "w-3 h-3 rounded-full transition-all duration-300",
                            i < course.difficulty ? course.levelColor : "bg-neutral-300"
                          )}
                        />
                      ))}
                    </div>
                  </div>
                  
                  {/* Level Badge */}
                  <div className="absolute top-4 right-4">
                    <span className={cn(
                      "text-white text-xs font-semibold px-3 py-1 rounded-full",
                      course.levelColor
                    )}>
                      {course.level}
                    </span>
                  </div>

                  {/* Progress Indicator */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-neutral-300/50">
                    <div className={cn(
                      "h-full transition-all duration-1000 delay-500",
                      course.levelColor,
                      isInView && "animate-pulse"
                    )} style={{ width: `${(course.difficulty / 5) * 100}%` }} />
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className={cn(
                      "text-xl font-semibold mb-2 group-hover:transition-colors flex-1",
                      "text-foreground group-hover:" + course.levelText
                    )}>
                      {course.title}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-neutral-500">
                      <BookOpen className="w-3 h-3" />
                      <span>{course.projects}</span>
                    </div>
                  </div>

                  <p className="text-neutral-600 text-sm leading-relaxed mb-4">
                    {course.description}
                  </p>

                  {/* Learning Outcomes */}
                  <div className="mb-4">
                    <div className="text-xs font-medium text-neutral-700 mb-2">You'll Master:</div>
                    <div className="space-y-1">
                      {course.outcomes.slice(0, 2).map((outcome, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-neutral-600">
                          <CheckCircle className="w-3 h-3 text-success" />
                          <span>{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {course.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-neutral-100 text-neutral-700 text-xs font-medium px-2 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Course Stats */}
                  <div className="flex items-center justify-between text-sm text-neutral-500 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{course.students}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-warning text-warning" />
                      <span className="font-medium">{course.rating}</span>
                    </div>
                  </div>

                  {/* Next Step Indicator */}
                  <div className="mb-4 p-3 bg-neutral-50 rounded-lg border border-neutral-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-medium text-neutral-700">Next Step:</div>
                        <div className="text-sm text-neutral-600">{course.nextStep}</div>
                      </div>
                      <TrendingUp className="w-4 h-4 text-success" />
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button className="w-full group/btn" variant={course.featured ? "default" : "outline"}>
                    {course.featured ? "Start Learning" : "Enroll Now"}
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Learning Path Guidance */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <div className="bg-card border border-neutral-200 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Not Sure Where to Start?
            </h3>
            <p className="text-neutral-600 mb-6 max-w-2xl mx-auto">
              Take our 2-minute assessment to get a personalized learning path 
              based on your background, goals, and time availability.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="group">
                <Award className="mr-2 w-5 h-5" />
                Get My Learning Path
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="group">
                Browse All Courses
                <BookOpen className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
            
            <div className="mt-6 flex items-center justify-center gap-8 text-sm text-neutral-500">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span>Personalized recommendations</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span>Career-focused guidance</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span>Flexible scheduling</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
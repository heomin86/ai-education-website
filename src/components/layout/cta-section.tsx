"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle, 
  TrendingUp,
  Clock,
  Award,
  Users,
  BookOpen
} from "lucide-react"

const benefits = [
  "Access to 50+ premium AI courses",
  "Hands-on projects with real datasets",
  "1-on-1 mentorship from AI experts",
  "Industry-recognized certificates",
  "Lifetime access to course materials",
  "Active community of 10k+ learners",
]

export function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  return (
    <section ref={ref} className="relative py-24 bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div 
          className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-20 right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-32 right-32 w-4 h-4 bg-yellow-400 rounded-full"
        animate={{
          y: [0, -20, 0],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-32 left-32 w-3 h-3 bg-purple-400 rounded-sm rotate-45"
        animate={{
          rotate: [45, 135, 45],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 mb-8"
          >
            <Sparkles className="w-5 h-5 text-warning" />
            <span className="font-medium">🔥 Limited Time: 30% Off All Courses</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Your AI Career Starts{" "}
            <span className="text-warning">Now</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-12"
          >
            Join 15,000+ students who landed AI roles at top companies. 
            Get personalized guidance, hands-on projects, and career support.
          </motion.p>

          {/* Value Proposition Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            <div className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 text-center">
              <TrendingUp className="w-8 h-8 text-warning mx-auto mb-3" />
              <div className="text-2xl font-bold mb-2">92% Success Rate</div>
              <div className="text-white/80 text-sm">Career advancement within 6 months</div>
            </div>
            <div className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 text-center">
              <Clock className="w-8 h-8 text-success mx-auto mb-3" />
              <div className="text-2xl font-bold mb-2">Flexible Learning</div>
              <div className="text-white/80 text-sm">Study at your own pace, anywhere</div>
            </div>
            <div className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 text-center">
              <Award className="w-8 h-8 text-warning mx-auto mb-3" />
              <div className="text-2xl font-bold mb-2">Industry Recognition</div>
              <div className="text-white/80 text-sm">Certificates valued by top employers</div>
            </div>
          </motion.div>

          {/* Benefits List */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-3 text-left"
              >
                <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                <span className="text-white/90">{benefit}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12"
          >
            <Button 
              size="xl" 
              variant="outline" 
              className="bg-white text-primary border-white hover:bg-white/90 hover:text-primary/90 group shadow-xl font-semibold"
            >
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="xl" 
              variant="ghost" 
              className="text-white border-white/30 hover:bg-white/10 hover:border-white/50 font-semibold"
            >
              <BookOpen className="mr-2 w-5 h-5" />
              Explore Courses
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}} 
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/80 text-sm mb-12"
          >
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>7-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>30-day money-back guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>Cancel anytime</span>
            </div>
          </motion.div>

          {/* Social Proof & Urgency */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-8"
          >
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold mb-2">🔥 Join This Week & Save 30%</h3>
              <p className="text-white/80">Only 47 spots left at this price. Offer expires in 3 days.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center mb-8">
              <div className="flex flex-col items-center">
                <Users className="w-8 h-8 text-white/80 mb-3" />
                <div className="text-3xl font-bold mb-2">15,247</div>
                <div className="text-white/70">Students This Month</div>
              </div>
              <div className="flex flex-col items-center">
                <TrendingUp className="w-8 h-8 text-warning mb-3" />
                <div className="text-3xl font-bold mb-2">$85K</div>
                <div className="text-white/70">Avg. Salary Increase</div>
              </div>
              <div className="flex flex-col items-center">
                <Award className="w-8 h-8 text-success mb-3" />
                <div className="text-3xl font-bold mb-2">4.9/5</div>
                <div className="text-white/70">Student Rating</div>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-white/70 mb-4">
                Trusted by professionals at leading companies
              </p>
              <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
                {["Google", "Microsoft", "OpenAI", "Meta", "Tesla", "NVIDIA"].map((company) => (
                  <div key={company} className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-white/20 rounded flex items-center justify-center">
                      <span className="text-xs font-bold">{company[0]}</span>
                    </div>
                    <span className="text-white/70 font-medium text-sm">{company}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
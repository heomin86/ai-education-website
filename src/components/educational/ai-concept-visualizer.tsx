"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { 
  Brain, 
  Network, 
  Eye, 
  MessageSquare, 
  Zap,
  ArrowRight,
  Play,
  Pause
} from "lucide-react"
import { cn } from "@/lib/utils"

interface ConceptNode {
  id: string
  title: string
  description: string
  icon: any
  x: number
  y: number
  color: string
  connections: string[]
}

const concepts: ConceptNode[] = [
  {
    id: "ml",
    title: "Machine Learning",
    description: "Algorithms that learn patterns from data",
    icon: Brain,
    x: 50,
    y: 20,
    color: "bg-primary text-white",
    connections: ["dl", "cv", "nlp"]
  },
  {
    id: "dl",
    title: "Deep Learning",
    description: "Neural networks with multiple layers",
    icon: Network,
    x: 20,
    y: 60,
    color: "bg-success text-white",
    connections: ["cv", "nlp"]
  },
  {
    id: "cv",
    title: "Computer Vision",
    description: "Teaching computers to see and interpret images",
    icon: Eye,
    x: 80,
    y: 60,
    color: "bg-warning text-white",
    connections: ["nlp"]
  },
  {
    id: "nlp",
    title: "Natural Language Processing",
    description: "Understanding and generating human language",
    icon: MessageSquare,
    x: 50,
    y: 90,
    color: "bg-neutral-700 text-white",
    connections: []
  }
]

interface AnimatedConnectionProps {
  from: ConceptNode
  to: ConceptNode
  isActive: boolean
}

function AnimatedConnection({ from, to, isActive }: AnimatedConnectionProps) {
  const fromX = (from.x / 100) * 400 + 40
  const fromY = (from.y / 100) * 300 + 40
  const toX = (to.x / 100) * 400 + 40
  const toY = (to.y / 100) * 300 + 40

  return (
    <motion.line
      x1={fromX}
      y1={fromY}
      x2={toX}
      y2={toY}
      stroke={isActive ? "hsl(var(--primary))" : "hsl(var(--neutral-300))"}
      strokeWidth={isActive ? "3" : "2"}
      strokeDasharray={isActive ? "0" : "5,5"}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ 
        pathLength: 1, 
        opacity: isActive ? 0.8 : 0.3,
        strokeDashoffset: isActive ? 0 : -20
      }}
      transition={{ 
        duration: 1.5, 
        delay: Math.random() * 0.5,
        strokeDashoffset: { duration: 2, repeat: Infinity, ease: "linear" }
      }}
    />
  )
}

export function AIConceptVisualizer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeNode, setActiveNode] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const getConnectedNodes = (nodeId: string): string[] => {
    const node = concepts.find(c => c.id === nodeId)
    if (!node) return []
    
    // Get direct connections
    const connected = [...node.connections]
    
    // Get nodes that connect to this one
    concepts.forEach(concept => {
      if (concept.connections.includes(nodeId)) {
        connected.push(concept.id)
      }
    })
    
    return connected
  }

  const startAnimation = () => {
    setIsPlaying(true)
    let index = 0
    
    const animate = () => {
      setActiveNode(concepts[index].id)
      index = (index + 1) % concepts.length
      
      setTimeout(() => {
        if (isPlaying) {
          animate()
        }
      }, 2000)
    }
    
    animate()
  }

  const stopAnimation = () => {
    setIsPlaying(false)
    setActiveNode(null)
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
            Understanding{" "}
            <span className="text-primary">AI Concepts</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-neutral-600 max-w-2xl mx-auto mb-8"
          >
            Explore how different AI technologies connect and build upon each other. 
            Hover over concepts to see their relationships.
          </motion.p>

          {/* Animation Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center gap-4"
          >
            <button
              onClick={isPlaying ? stopAnimation : startAnimation}
              className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-5 h-5" />
                  Pause Tour
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  Start Interactive Tour
                </>
              )}
            </button>
          </motion.div>
        </div>

        {/* Concept Visualization */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-background border border-neutral-200 rounded-2xl p-8 shadow-lg">
            {/* Concept Network */}
            <div className="relative">
              {/* SVG for connections */}
              <svg 
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ height: '380px' }}
              >
                {concepts.map(fromNode => 
                  fromNode.connections.map(toId => {
                    const toNode = concepts.find(c => c.id === toId)
                    if (!toNode) return null
                    
                    const isConnectionActive = Boolean(
                      activeNode === fromNode.id || 
                      activeNode === toId ||
                      (activeNode && getConnectedNodes(activeNode)?.includes(fromNode.id)) ||
                      (activeNode && getConnectedNodes(activeNode)?.includes(toId))
                    )
                    
                    return (
                      <AnimatedConnection
                        key={`${fromNode.id}-${toId}`}
                        from={fromNode}
                        to={toNode}
                        isActive={isConnectionActive}
                      />
                    )
                  })
                )}
              </svg>

              {/* Concept Nodes */}
              <div className="relative" style={{ height: '380px' }}>
                {concepts.map((concept, index) => (
                  <motion.div
                    key={concept.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: `${concept.x}%`,
                      top: `${concept.y}%`
                    }}
                  >
                    <motion.div
                      className={cn(
                        "w-20 h-20 rounded-full flex items-center justify-center cursor-pointer shadow-lg border-4 border-background transition-all duration-300",
                        concept.color,
                        activeNode === concept.id && "scale-125 shadow-xl ring-4 ring-primary/30",
                        activeNode && activeNode !== concept.id && getConnectedNodes(activeNode).includes(concept.id) && "scale-110 ring-2 ring-primary/20"
                      )}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onHoverStart={() => !isPlaying && setActiveNode(concept.id)}
                      onHoverEnd={() => !isPlaying && setActiveNode(null)}
                    >
                      <concept.icon className="w-8 h-8" />
                    </motion.div>

                    {/* Concept Label */}
                    <div className="absolute top-24 left-1/2 transform -translate-x-1/2 text-center">
                      <div className="text-sm font-semibold text-foreground mb-1">
                        {concept.title}
                      </div>
                      <div className="text-xs text-neutral-600 max-w-32">
                        {concept.description}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Active Concept Details */}
            {activeNode && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="mt-8 bg-neutral-50 border border-neutral-200 rounded-xl p-6"
              >
                {(() => {
                  const concept = concepts.find(c => c.id === activeNode)
                  if (!concept) return null
                  
                  return (
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", concept.color)}>
                          <concept.icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-xl font-semibold text-foreground">
                          {concept.title}
                        </h3>
                      </div>
                      <p className="text-neutral-600 mb-4">
                        {concept.description}
                      </p>
                      
                      {concept.connections.length > 0 && (
                        <div>
                          <div className="text-sm font-medium text-neutral-700 mb-2">
                            Connected to:
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {concept.connections.map(connId => {
                              const connectedConcept = concepts.find(c => c.id === connId)
                              if (!connectedConcept) return null
                              
                              return (
                                <span
                                  key={connId}
                                  className="inline-flex items-center gap-2 bg-background border border-neutral-200 rounded-lg px-3 py-1 text-sm"
                                >
                                  <connectedConcept.icon className="w-4 h-4" />
                                  {connectedConcept.title}
                                </span>
                              )
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })()}
              </motion.div>
            )}
          </div>

          {/* Learning Paths */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12 text-center"
          >
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Choose Your Learning Path
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {concepts.map((concept) => (
                <motion.button
                  key={concept.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-card border border-neutral-200 rounded-xl p-4 text-left hover:shadow-md transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", concept.color)}>
                      <concept.icon className="w-4 h-4" />
                    </div>
                    <span className="font-medium text-foreground">
                      {concept.title}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-600">
                      Start Learning
                    </span>
                    <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
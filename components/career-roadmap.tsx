"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Circle, Lock, BookOpen, Code, Trophy, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface RoadmapNode {
  id: string
  title: string
  description: string
  status: "completed" | "current" | "locked"
  duration: string
  skills: string[]
  level: number
}

const roadmapData: Record<string, RoadmapNode[]> = {
  "Java Developer": [
    {
      id: "1",
      title: "Java Fundamentals",
      description: "Master core Java concepts, OOP principles, and basic syntax",
      status: "completed",
      duration: "4 weeks",
      skills: ["Variables", "Data Types", "OOP", "Collections"],
      level: 1,
    },
    {
      id: "2",
      title: "Advanced Java",
      description: "Learn multithreading, streams, and advanced design patterns",
      status: "current",
      duration: "6 weeks",
      skills: ["Concurrency", "Streams API", "Design Patterns", "JVM"],
      level: 2,
    },
    {
      id: "3",
      title: "Spring Framework",
      description: "Build enterprise applications with Spring Boot and Spring MVC",
      status: "locked",
      duration: "8 weeks",
      skills: ["Spring Boot", "Spring MVC", "Spring Data", "REST APIs"],
      level: 3,
    },
    {
      id: "4",
      title: "Microservices Architecture",
      description: "Design and implement scalable microservices systems",
      status: "locked",
      duration: "10 weeks",
      skills: ["Docker", "Kubernetes", "Service Mesh", "API Gateway"],
      level: 4,
    },
  ],
  "Frontend Developer": [
    {
      id: "1",
      title: "HTML & CSS Mastery",
      description: "Build responsive and accessible web interfaces",
      status: "completed",
      duration: "3 weeks",
      skills: ["HTML5", "CSS3", "Flexbox", "Grid", "Responsive Design"],
      level: 1,
    },
    {
      id: "2",
      title: "JavaScript Essentials",
      description: "Master modern JavaScript and ES6+ features",
      status: "current",
      duration: "5 weeks",
      skills: ["ES6+", "Async/Await", "DOM", "Fetch API"],
      level: 2,
    },
    {
      id: "3",
      title: "React Development",
      description: "Build dynamic UIs with React and modern tooling",
      status: "locked",
      duration: "8 weeks",
      skills: ["React", "Hooks", "Context", "React Router"],
      level: 3,
    },
    {
      id: "4",
      title: "Advanced Frontend",
      description: "Performance optimization and advanced patterns",
      status: "locked",
      duration: "6 weeks",
      skills: ["Next.js", "TypeScript", "Testing", "Performance"],
      level: 4,
    },
  ],
  "Full Stack Developer": [
    {
      id: "1",
      title: "Frontend Foundations",
      description: "Master HTML, CSS, and JavaScript fundamentals",
      status: "completed",
      duration: "6 weeks",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      level: 1,
    },
    {
      id: "2",
      title: "Backend Development",
      description: "Learn server-side programming and databases",
      status: "current",
      duration: "8 weeks",
      skills: ["Node.js", "Express", "SQL", "MongoDB"],
      level: 2,
    },
    {
      id: "3",
      title: "API Design & Integration",
      description: "Build and consume RESTful and GraphQL APIs",
      status: "locked",
      duration: "6 weeks",
      skills: ["REST", "GraphQL", "Authentication", "Authorization"],
      level: 3,
    },
    {
      id: "4",
      title: "DevOps & Deployment",
      description: "Deploy and maintain full-stack applications",
      status: "locked",
      duration: "7 weeks",
      skills: ["Docker", "CI/CD", "AWS", "Monitoring"],
      level: 4,
    },
  ],
  "DevOps Engineer": [
    {
      id: "1",
      title: "Linux & Scripting",
      description: "Master Linux administration and shell scripting",
      status: "completed",
      duration: "5 weeks",
      skills: ["Linux", "Bash", "Python", "Networking"],
      level: 1,
    },
    {
      id: "2",
      title: "Containerization",
      description: "Learn Docker and container orchestration",
      status: "current",
      duration: "6 weeks",
      skills: ["Docker", "Kubernetes", "Helm", "Container Security"],
      level: 2,
    },
    {
      id: "3",
      title: "CI/CD Pipelines",
      description: "Automate build, test, and deployment processes",
      status: "locked",
      duration: "7 weeks",
      skills: ["Jenkins", "GitLab CI", "GitHub Actions", "ArgoCD"],
      level: 3,
    },
    {
      id: "4",
      title: "Cloud & Infrastructure",
      description: "Design and manage cloud infrastructure",
      status: "locked",
      duration: "10 weeks",
      skills: ["AWS", "Terraform", "Monitoring", "Security"],
      level: 4,
    },
  ],
  "Data Scientist": [
    {
      id: "1",
      title: "Python & Statistics",
      description: "Learn Python programming and statistical analysis",
      status: "completed",
      duration: "6 weeks",
      skills: ["Python", "NumPy", "Pandas", "Statistics"],
      level: 1,
    },
    {
      id: "2",
      title: "Machine Learning",
      description: "Master ML algorithms and model training",
      status: "current",
      duration: "10 weeks",
      skills: ["Scikit-learn", "Regression", "Classification", "Clustering"],
      level: 2,
    },
    {
      id: "3",
      title: "Deep Learning",
      description: "Build neural networks and deep learning models",
      status: "locked",
      duration: "12 weeks",
      skills: ["TensorFlow", "PyTorch", "CNN", "RNN"],
      level: 3,
    },
    {
      id: "4",
      title: "MLOps & Production",
      description: "Deploy and monitor ML models in production",
      status: "locked",
      duration: "8 weeks",
      skills: ["MLflow", "Model Deployment", "Monitoring", "A/B Testing"],
      level: 4,
    },
  ],
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "completed":
      return <CheckCircle2 className="w-6 h-6 text-primary" />
    case "current":
      return <Circle className="w-6 h-6 text-accent fill-accent" />
    case "locked":
      return <Lock className="w-6 h-6 text-muted-foreground" />
    default:
      return <Circle className="w-6 h-6" />
  }
}

const getLevelIcon = (level: number) => {
  const icons = [BookOpen, Code, Zap, Trophy]
  const Icon = icons[level - 1] || BookOpen
  return <Icon className="w-5 h-5" />
}

export function CareerRoadmap({ careerPath }: { careerPath: string }) {
  const nodes = roadmapData[careerPath] || []

  return (
    <div className="max-w-5xl mx-auto">
      <div className="relative">
        {/* Connecting line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border md:left-1/2" />

        {/* Roadmap nodes */}
        <div className="space-y-12">
          {nodes.map((node, index) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className={`relative flex items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
            >
              {/* Node indicator */}
              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.2 + 0.3, type: "spring" }}
                  className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    node.status === "completed"
                      ? "bg-primary/20 border-2 border-primary"
                      : node.status === "current"
                        ? "bg-accent/20 border-2 border-accent glow-primary"
                        : "bg-muted border-2 border-border"
                  }`}
                >
                  {getStatusIcon(node.status)}
                </motion.div>
              </div>

              {/* Content card */}
              <div
                className={`w-full md:w-5/12 ml-24 md:ml-0 ${index % 2 === 0 ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"}`}
              >
                <Card className={`glass-card p-6 ${node.status === "current" ? "border-accent" : ""}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                        {getLevelIcon(node.level)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{node.title}</h3>
                        <p className="text-sm text-muted-foreground">{node.duration}</p>
                      </div>
                    </div>
                    <Badge variant={node.status === "current" ? "default" : "secondary"}>Level {node.level}</Badge>
                  </div>

                  <p className="text-muted-foreground mb-4">{node.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {node.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <Button
                    size="sm"
                    variant={node.status === "current" ? "default" : "outline"}
                    disabled={node.status === "locked"}
                    className="w-full"
                  >
                    {node.status === "completed"
                      ? "Review"
                      : node.status === "current"
                        ? "Continue Learning"
                        : "Locked"}
                  </Button>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Summary card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: nodes.length * 0.2 + 0.5 }}
        className="mt-12"
      >
        <Card className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Your Progress</h3>
              <p className="text-muted-foreground">Complete all levels to become a certified {careerPath}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary">
                {Math.round((nodes.filter((n) => n.status === "completed").length / nodes.length) * 100)}%
              </div>
              <p className="text-sm text-muted-foreground">Completed</p>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}

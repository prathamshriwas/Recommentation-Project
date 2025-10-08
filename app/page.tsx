"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
  CheckCircle2,
  ArrowRight,
  Code,
  Palette,
  Database,
  Cloud,
  Brain,
} from "lucide-react"
import { Navigation } from "@/components/navigation"
import { HeroVideoLoop } from "@/components/hero-video-loop"
import { AutoTypingText } from "@/components/auto-typing-text"
import { Suspense } from "react"

export default function HomePage() {
  const features = [
    {
      icon: Target,
      title: "Personalized Plans",
      description: "AI-powered development plans tailored to your skills, experience, and goals",
    },
    {
      icon: TrendingUp,
      title: "Skill Gap Analysis",
      description: "Identify what you need to learn to reach your next career milestone",
    },
    {
      icon: Users,
      title: "Industry Insights",
      description: "Stay updated with the latest trends and in-demand skills in tech",
    },
    {
      icon: Zap,
      title: "Fast & Accurate",
      description: "Get comprehensive recommendations in seconds, not hours",
    },
  ]

  const steps = [
    {
      number: "01",
      title: "Upload Your Profile",
      description: "Share your resume, portfolio, or career information with our secure platform",
    },
    {
      number: "02",
      title: "AI Analysis",
      description: "Our advanced AI analyzes your skills, experience, and career aspirations",
    },
    {
      number: "03",
      title: "Get Your Plan",
      description: "Receive a personalized, interactive development plan with clear milestones",
    },
  ]

  const careerPaths = [
    {
      icon: Code,
      title: "Java Developer",
      description: "Backend development with Spring Boot, microservices, and enterprise solutions",
      color: "from-orange-500/20 to-red-500/20",
    },
    {
      icon: Palette,
      title: "Frontend Developer",
      description: "Modern web development with React, Next.js, and cutting-edge UI frameworks",
      color: "from-blue-500/20 to-cyan-500/20",
    },
    {
      icon: Database,
      title: "Full Stack Developer",
      description: "End-to-end development combining frontend, backend, and database expertise",
      color: "from-green-500/20 to-emerald-500/20",
    },
    {
      icon: Cloud,
      title: "DevOps Engineer",
      description: "Infrastructure automation, CI/CD pipelines, and cloud platform management",
      color: "from-purple-500/20 to-pink-500/20",
    },
    {
      icon: Brain,
      title: "Data Scientist",
      description: "Machine learning, data analysis, and AI model development",
      color: "from-yellow-500/20 to-orange-500/20",
    },
  ]

  return (
    <div className="min-h-screen grid-background">
      <Navigation />

      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-accent/10 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">AI-Powered Career Development</span>
              </motion.div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance leading-tight">
                <AutoTypingText
                  texts={[
                    "Recommendation System for Personalized Individual Development Plans",
                    "Build Your Tech Career With Confidence",
                    "AI-Powered Career Growth",
                  ]}
                />
              </h1>

              <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
                Get personalized recommendations powered by AI. Upload your profile and discover the exact skills,
                resources, and milestones you need to achieve your career goals.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="glow-primary text-lg h-14 px-8">
                  <Link href="/upload">
                    Get Started Free
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg h-14 px-8 bg-transparent">
                  <Link href="#how-it-works">Learn More</Link>
                </Button>
              </div>

              <div className="flex items-center gap-6 mt-8">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">100% secure</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative glass-card rounded-2xl p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl" />
                <div className="relative">
                  <Suspense
                    fallback={
                      <div className="w-full h-[400px] flex items-center justify-center">
                        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full" />
                      </div>
                    }
                  >
                    <HeroVideoLoop />
                  </Suspense>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
              Why Choose <span className="text-primary">Our System</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Leverage cutting-edge AI technology to accelerate your career growth
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card rounded-xl p-6 hover:glow-primary transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-pretty">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
              How It <span className="text-primary">Works</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Three simple steps to your personalized development plan
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <div className="glass-card rounded-xl p-8 h-full">
                  <div className="text-6xl font-bold text-primary/20 mb-4">{step.number}</div>
                  <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-pretty leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-primary/50" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Paths Section */}
      <section id="career-paths" className="relative py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
              Explore <span className="text-primary">Career Paths</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Discover personalized recommendations for various tech career paths
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {careerPaths.map((path, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card rounded-xl p-6 hover:glow-primary transition-all duration-300 group cursor-pointer"
              >
                <div
                  className={`w-14 h-14 rounded-lg bg-gradient-to-br ${path.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <path.icon className="w-7 h-7 text-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{path.title}</h3>
                <p className="text-muted-foreground text-pretty leading-relaxed">{path.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-2xl p-12 md:p-16 text-center glow-primary"
          >
            <div className="max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Ready to Accelerate Your Career?</h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
                Join thousands of developers who have transformed their careers with personalized AI-powered
                recommendations. Start your journey today.
              </p>
              <Button asChild size="lg" className="glow-primary text-lg h-14 px-8">
                <Link href="/upload">
                  Get Your Free Plan
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 border-t border-border/50">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <span className="font-bold">CareerPath AI</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2025 CareerPath AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

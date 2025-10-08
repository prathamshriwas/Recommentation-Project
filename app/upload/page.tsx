"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Upload, FileText, Sparkles, ArrowLeft, Mic, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { useAuth } from "@/lib/auth"

export default function UploadPage() {
  const router = useRouter()
  const { isAuthenticated } = useAuth()
  const [isDragging, setIsDragging] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [textInput, setTextInput] = useState("")
  const [isRecording, setIsRecording] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen grid-background flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    )
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) {
      setFile(droppedFile)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
    }
  }

  const handleUpload = async () => {
    if (!file && !textInput) return

    setIsUploading(true)

    // Simulate upload process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    router.push("/roadmap")
  }

  const handleVoiceRecord = () => {
    setIsRecording(!isRecording)
    // In a real implementation, this would use the Web Speech API
    if (!isRecording) {
      // Start recording
      console.log("[v0] Starting voice recording...")
    } else {
      // Stop recording
      console.log("[v0] Stopping voice recording...")
    }
  }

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

      <div className="relative container mx-auto px-4 py-24 flex flex-col items-center justify-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="self-start mb-8"
        >
          <Button asChild variant="ghost" size="sm">
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6"
          >
            <Sparkles className="w-10 h-10 text-primary" />
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-balance">
            Share Your Information
            <span className="block text-primary">Get Personalized Recommendations</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Upload your resume, type your details, or use voice input to receive personalized development plan
            recommendations
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="w-full max-w-2xl"
        >
          <Tabs defaultValue="file" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="file">
                <Upload className="w-4 h-4 mr-2" />
                File Upload
              </TabsTrigger>
              <TabsTrigger value="text">
                <MessageSquare className="w-4 h-4 mr-2" />
                Text Input
              </TabsTrigger>
              <TabsTrigger value="voice">
                <Mic className="w-4 h-4 mr-2" />
                Voice Input
              </TabsTrigger>
            </TabsList>

            <TabsContent value="file">
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`glass-card rounded-2xl p-12 transition-all duration-300 ${
                  isDragging ? "border-primary glow-primary scale-105" : ""
                }`}
              >
                <div className="flex flex-col items-center justify-center text-center">
                  <motion.div
                    animate={{
                      y: isDragging ? -10 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Upload className="w-16 h-16 text-primary mb-6" />
                  </motion.div>

                  {!file ? (
                    <>
                      <h3 className="text-2xl font-semibold mb-2">Drop your document here</h3>
                      <p className="text-muted-foreground mb-6">or click to browse files</p>

                      <input
                        type="file"
                        id="file-upload"
                        className="hidden"
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        onChange={handleFileSelect}
                      />

                      <label htmlFor="file-upload">
                        <Button size="lg" className="cursor-pointer" asChild>
                          <span>Select File</span>
                        </Button>
                      </label>

                      <p className="text-sm text-muted-foreground mt-4">Supports PDF, DOC, DOCX, JPG, PNG</p>
                    </>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-full"
                    >
                      <div className="flex items-center justify-center gap-3 mb-6 p-4 bg-secondary rounded-lg">
                        <FileText className="w-8 h-8 text-primary" />
                        <div className="text-left flex-1">
                          <p className="font-medium">{file.name}</p>
                          <p className="text-sm text-muted-foreground">{(file.size / 1024).toFixed(2)} KB</p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button size="lg" onClick={handleUpload} disabled={isUploading} className="flex-1">
                          {isUploading ? (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                                className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full mr-2"
                              />
                              Processing...
                            </>
                          ) : (
                            "Generate Recommendations"
                          )}
                        </Button>

                        <Button size="lg" variant="outline" onClick={() => setFile(null)} disabled={isUploading}>
                          Cancel
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="text">
              <div className="glass-card rounded-2xl p-12">
                <div className="flex flex-col items-center justify-center text-center">
                  <MessageSquare className="w-16 h-16 text-primary mb-6" />
                  <h3 className="text-2xl font-semibold mb-2">Type Your Information</h3>
                  <p className="text-muted-foreground mb-6">
                    Share your skills, experience, and career goals in text format
                  </p>

                  <Textarea
                    placeholder="Example: I'm a software developer with 3 years of experience in React and Node.js. I want to transition into a senior full-stack role and learn cloud technologies..."
                    className="min-h-[200px] mb-6 bg-background/50"
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                  />

                  <Button
                    size="lg"
                    onClick={handleUpload}
                    disabled={isUploading || !textInput.trim()}
                    className="w-full"
                  >
                    {isUploading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                          className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full mr-2"
                        />
                        Processing...
                      </>
                    ) : (
                      "Generate Recommendations"
                    )}
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="voice">
              <div className="glass-card rounded-2xl p-12">
                <div className="flex flex-col items-center justify-center text-center">
                  <motion.div
                    animate={{
                      scale: isRecording ? [1, 1.2, 1] : 1,
                    }}
                    transition={{
                      duration: 1,
                      repeat: isRecording ? Number.POSITIVE_INFINITY : 0,
                    }}
                  >
                    <Mic className={`w-16 h-16 mb-6 ${isRecording ? "text-red-500" : "text-primary"}`} />
                  </motion.div>

                  <h3 className="text-2xl font-semibold mb-2">Voice Input</h3>
                  <p className="text-muted-foreground mb-6">
                    {isRecording ? "Recording... Click to stop" : "Click the button below to start recording"}
                  </p>

                  {isRecording && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mb-6 p-4 bg-red-500/10 rounded-lg border border-red-500/20"
                    >
                      <p className="text-sm text-red-500">Recording in progress...</p>
                    </motion.div>
                  )}

                  <div className="flex gap-3 w-full">
                    <Button
                      size="lg"
                      onClick={handleVoiceRecord}
                      variant={isRecording ? "destructive" : "default"}
                      className="flex-1"
                    >
                      {isRecording ? "Stop Recording" : "Start Recording"}
                    </Button>

                    {isRecording && (
                      <Button size="lg" onClick={handleUpload} disabled={isUploading} className="flex-1">
                        {isUploading ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                              className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full mr-2"
                            />
                            Processing...
                          </>
                        ) : (
                          "Generate Recommendations"
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-muted-foreground">
              Your data is processed securely and never shared with third parties
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

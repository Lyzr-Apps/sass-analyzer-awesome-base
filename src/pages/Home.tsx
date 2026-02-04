import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { callAIAgent } from '@/utils/aiAgent'
import type { NormalizedAgentResponse } from '@/utils/aiAgent'
import {
  Sparkles,
  Instagram,
  Linkedin,
  Loader2,
  RefreshCw,
  Share2,
  CheckCircle,
  XCircle,
  Eye,
  Palette,
  Calendar,
  TrendingUp,
  Lightbulb,
  Heart,
  Zap
} from 'lucide-react'

// =============================================================================
// TypeScript Interfaces - Based on REAL test response data
// =============================================================================

interface InstagramAnalysis {
  color_palette: string
  posting_patterns: string
  content_themes: string[]
  aesthetic_vibe: string
}

interface LinkedinAnalysis {
  headline_energy: string
  summary_tone: string
  experience_vibe: string
}

interface PersonaResult {
  personality_summary: string
  instagram_analysis: InstagramAnalysis
  linkedin_analysis: LinkedinAnalysis
  sassy_insights: string[]
  hype_compliments: string[]
  fun_observations: string[]
}

// =============================================================================
// Agent Configuration
// =============================================================================

const AGENT_ID = '69830fc8735369fe4de3432b'

// =============================================================================
// Loading Messages
// =============================================================================

const LOADING_MESSAGES = [
  'Stalking your grid respectfully...',
  'Judging your LinkedIn headline (lovingly)...',
  'Consulting the vibe oracle...',
  'Analyzing your aesthetic energy...',
  'Reading between the stories...',
  'Decoding your professional swagger...',
]

// =============================================================================
// Inline Components
// =============================================================================

function HeroSection({ onStartAnalysis }: { onStartAnalysis: () => void }) {
  return (
    <div className="text-center mb-12 space-y-6">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 mb-4">
        <Sparkles className="w-10 h-10 text-white" />
      </div>

      <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 leading-tight">
        Ready to get absolutely hyped?
      </h1>

      <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
        Your social media tells a story. Let's decode your vibe with some sass, hype, and honest insights!
      </p>
    </div>
  )
}

function ConnectionCards() {
  return (
    <div className="grid md:grid-cols-2 gap-4 mb-8 max-w-2xl mx-auto">
      <Card className="bg-gradient-to-br from-pink-500/10 to-purple-500/10 border-pink-500/20 backdrop-blur">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-pink-300">
            <Instagram className="w-5 h-5" />
            Instagram
          </CardTitle>
          <CardDescription className="text-gray-400">
            Auto-connected via agent
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-sm text-green-400">
            <CheckCircle className="w-4 h-4" />
            <span>Ready to analyze</span>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20 backdrop-blur">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-300">
            <Linkedin className="w-5 h-5" />
            LinkedIn
          </CardTitle>
          <CardDescription className="text-gray-400">
            Auto-connected via agent
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-sm text-green-400">
            <CheckCircle className="w-4 h-4" />
            <span>Ready to analyze</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function InputSection({
  input,
  setInput,
  onAnalyze,
  loading
}: {
  input: string
  setInput: (val: string) => void
  onAnalyze: () => void
  loading: boolean
}) {
  return (
    <Card className="max-w-3xl mx-auto bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-purple-500/30 backdrop-blur">
      <CardHeader>
        <CardTitle className="text-2xl text-white">Tell us about your socials</CardTitle>
        <CardDescription className="text-gray-400">
          Share your Instagram and LinkedIn details for personalized analysis
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="Example: Instagram - 15 posts about coffee, latte art, morning sunrises posted 6-8am. LinkedIn - Senior Growth Marketing Manager, 5 years experience, coffee enthusiast..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="min-h-32 bg-gray-900/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-purple-500"
          disabled={loading}
        />

        <Button
          onClick={onAnalyze}
          disabled={loading || !input.trim()}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-6 text-lg rounded-2xl shadow-lg shadow-purple-500/30"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Analyzing Your Vibe...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Analyze My Vibe
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}

function LoadingState({ currentMessage }: { currentMessage: string }) {
  return (
    <div className="max-w-2xl mx-auto text-center space-y-6">
      <div className="relative">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 animate-pulse">
          <Sparkles className="w-12 h-12 text-white animate-spin" />
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
          {currentMessage}
        </p>
        <p className="text-gray-400">This might take a moment...</p>
      </div>
    </div>
  )
}

function PersonaTitleCard({ summary }: { summary: string }) {
  return (
    <Card className="bg-gradient-to-br from-purple-600 to-pink-600 border-0 shadow-2xl shadow-purple-500/50">
      <CardContent className="p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-4">
          <Zap className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
          {summary}
        </h2>
      </CardContent>
    </Card>
  )
}

function VibeBreakdown({ instagram, linkedin }: { instagram: InstagramAnalysis; linkedin: LinkedinAnalysis }) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card className="bg-gradient-to-br from-pink-500/10 to-purple-500/10 border-pink-500/20 backdrop-blur">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-pink-300">
            <Instagram className="w-5 h-5" />
            Instagram Vibes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Palette className="w-4 h-4 text-pink-400" />
              <span className="text-sm font-semibold text-gray-300">Color Palette</span>
            </div>
            <p className="text-white">{instagram.color_palette}</p>
          </div>

          <Separator className="bg-pink-500/20" />

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-pink-400" />
              <span className="text-sm font-semibold text-gray-300">Posting Patterns</span>
            </div>
            <p className="text-white">{instagram.posting_patterns}</p>
          </div>

          <Separator className="bg-pink-500/20" />

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Eye className="w-4 h-4 text-pink-400" />
              <span className="text-sm font-semibold text-gray-300">Aesthetic Vibe</span>
            </div>
            <p className="text-white">{instagram.aesthetic_vibe}</p>
          </div>

          <Separator className="bg-pink-500/20" />

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-pink-400" />
              <span className="text-sm font-semibold text-gray-300">Content Themes</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {instagram.content_themes.map((theme, i) => (
                <Badge key={i} className="bg-pink-500/20 text-pink-300 border-pink-500/30">
                  {theme}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20 backdrop-blur">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-300">
            <Linkedin className="w-5 h-5" />
            LinkedIn Energy
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-semibold text-gray-300">Headline Energy</span>
            </div>
            <p className="text-white">{linkedin.headline_energy}</p>
          </div>

          <Separator className="bg-blue-500/20" />

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Eye className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-semibold text-gray-300">Summary Tone</span>
            </div>
            <p className="text-white">{linkedin.summary_tone}</p>
          </div>

          <Separator className="bg-blue-500/20" />

          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-semibold text-gray-300">Experience Vibe</span>
            </div>
            <p className="text-white">{linkedin.experience_vibe}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function SassyCompliments({ compliments }: { compliments: string[] }) {
  return (
    <Card className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/20 backdrop-blur">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-yellow-300">
          <Heart className="w-5 h-5" />
          Hype Compliments
        </CardTitle>
        <CardDescription className="text-gray-400">
          Because you deserve the flowers
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {compliments.map((compliment, i) => (
          <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-yellow-500/5 border border-yellow-500/10">
            <Sparkles className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
            <p className="text-white leading-relaxed">{compliment}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function SassyInsights({ insights }: { insights: string[] }) {
  return (
    <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20 backdrop-blur">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-purple-300">
          <Lightbulb className="w-5 h-5" />
          Sassy Insights
        </CardTitle>
        <CardDescription className="text-gray-400">
          The tea we needed to spill
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {insights.map((insight, i) => (
          <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-purple-500/5 border border-purple-500/10">
            <Zap className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
            <p className="text-white leading-relaxed">{insight}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function FunObservations({ observations }: { observations: string[] }) {
  return (
    <Card className="bg-gradient-to-br from-green-500/10 to-teal-500/10 border-green-500/20 backdrop-blur">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-green-300">
          <Eye className="w-5 h-5" />
          Fun Observations
        </CardTitle>
        <CardDescription className="text-gray-400">
          The little things we noticed
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {observations.map((observation, i) => (
          <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-green-500/5 border border-green-500/10">
            <Sparkles className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <p className="text-white leading-relaxed">{observation}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function ShareCard({ onRestart }: { onRestart: () => void }) {
  return (
    <Card className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700/30 backdrop-blur">
      <CardContent className="p-8 text-center space-y-4">
        <h3 className="text-2xl font-bold text-white">Love your vibe check?</h3>
        <p className="text-gray-400">Share it with your circle or analyze again!</p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share Your Vibe
          </Button>

          <Button
            onClick={onRestart}
            variant="outline"
            className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10 rounded-xl"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Glow up and try again?
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function ErrorState({ error, onRetry }: { error: string; onRetry: () => void }) {
  return (
    <Card className="max-w-2xl mx-auto bg-gradient-to-br from-red-500/10 to-orange-500/10 border-red-500/20 backdrop-blur">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-red-300">
          <XCircle className="w-5 h-5" />
          Oops! Something went wrong
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-white">{error}</p>
        <Button
          onClick={onRetry}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Try Again
        </Button>
      </CardContent>
    </Card>
  )
}

// =============================================================================
// Main Component
// =============================================================================

export default function Home() {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [response, setResponse] = useState<NormalizedAgentResponse | null>(null)
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0)

  const handleAnalyze = async () => {
    if (!input.trim()) return

    setLoading(true)
    setError(null)
    setResponse(null)
    setLoadingMessageIndex(0)

    // Rotate loading messages
    const messageInterval = setInterval(() => {
      setLoadingMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length)
    }, 2500)

    try {
      const result = await callAIAgent(input, AGENT_ID)

      clearInterval(messageInterval)

      if (result.success && result.response.status === 'success') {
        setResponse(result.response)
      } else {
        setError(result.response.message || 'Failed to analyze your vibe. Please try again.')
      }
    } catch (err) {
      clearInterval(messageInterval)
      setError('Network error. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleRestart = () => {
    setInput('')
    setResponse(null)
    setError(null)
  }

  const handleRetry = () => {
    setError(null)
  }

  // Extract persona data from response
  const personaData = response?.result as PersonaResult | undefined

  return (
    <div className="min-h-screen bg-[#0F0F1A] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section - Always visible */}
        {!response && !loading && <HeroSection onStartAnalysis={() => {}} />}

        {/* Connection Cards - Show when no response */}
        {!response && !loading && !error && <ConnectionCards />}

        {/* Input Section - Show when no response */}
        {!response && !loading && !error && (
          <InputSection
            input={input}
            setInput={setInput}
            onAnalyze={handleAnalyze}
            loading={loading}
          />
        )}

        {/* Loading State */}
        {loading && <LoadingState currentMessage={LOADING_MESSAGES[loadingMessageIndex]} />}

        {/* Error State */}
        {error && !loading && <ErrorState error={error} onRetry={handleRetry} />}

        {/* Results Section */}
        {response && personaData && !loading && (
          <ScrollArea className="h-auto">
            <div className="space-y-6">
              {/* Persona Title */}
              <PersonaTitleCard summary={personaData.personality_summary} />

              {/* Vibe Breakdown */}
              <VibeBreakdown
                instagram={personaData.instagram_analysis}
                linkedin={personaData.linkedin_analysis}
              />

              {/* Sassy Compliments */}
              {personaData.hype_compliments && personaData.hype_compliments.length > 0 && (
                <SassyCompliments compliments={personaData.hype_compliments} />
              )}

              {/* Sassy Insights */}
              {personaData.sassy_insights && personaData.sassy_insights.length > 0 && (
                <SassyInsights insights={personaData.sassy_insights} />
              )}

              {/* Fun Observations */}
              {personaData.fun_observations && personaData.fun_observations.length > 0 && (
                <FunObservations observations={personaData.fun_observations} />
              )}

              {/* Share Card */}
              <ShareCard onRestart={handleRestart} />
            </div>
          </ScrollArea>
        )}
      </div>
    </div>
  )
}

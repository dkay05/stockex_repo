import { Button } from "@/components/ui/button"
import { Check, Monitor, Smartphone, Globe } from "lucide-react"

const features = [
  "Advanced charts with technical indicators",
  "Real-time order execution",
  "Portfolio management tools",
  "Secure login with 2FA",
]

const platforms = [
  { icon: Globe, name: "Web", desc: "Trade from any browser" },
  { icon: Smartphone, name: "Mobile", desc: "iOS & Android apps" },
  { icon: Monitor, name: "Desktop", desc: "Windows & Mac" },
]

export function PlatformSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Platform</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-deep-blue mb-6 text-balance">
              Advanced STOCKEX Trading Platform
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Experience powerful trading technology designed for Indian markets with real-time data and seamless execution.
            </p>

            {/* Features List */}
            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-profit-green/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-profit-green" />
                  </div>
                  <span className="text-foreground font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            {/* Platform Options */}
            <div className="flex flex-wrap gap-4 mb-8">
              {platforms.map((platform, index) => (
                <div key={index} className="flex items-center gap-3 bg-muted rounded-xl px-4 py-3">
                  <platform.icon className="w-5 h-5 text-primary" />
                  <div>
                    <div className="text-sm font-semibold text-foreground">{platform.name}</div>
                    <div className="text-xs text-muted-foreground">{platform.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8">
              Access Platform
            </Button>
          </div>

          {/* Right Content - App Preview */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl p-6 lg:p-8 border border-border">
              {/* Desktop App Preview */}
              <div className="bg-deep-blue rounded-xl overflow-hidden">
                {/* Title Bar */}
                <div className="bg-deep-blue px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="flex-1 text-center text-sm text-white/60">STOCKEX Trading Platform</div>
                </div>
                
                {/* App Content */}
                <div className="bg-gray-900 p-4">
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="col-span-2 bg-gray-800 rounded-lg p-3">
                      {/* Chart Area */}
                      <div className="h-32 relative">
                        <svg className="w-full h-full" viewBox="0 0 200 80">
                          <defs>
                            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="#00C853" stopOpacity="0.3" />
                              <stop offset="100%" stopColor="#00C853" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M0,60 L20,55 L40,58 L60,40 L80,42 L100,30 L120,35 L140,20 L160,25 L180,15 L200,20"
                            fill="none"
                            stroke="#00C853"
                            strokeWidth="2"
                          />
                          <path
                            d="M0,60 L20,55 L40,58 L60,40 L80,42 L100,30 L120,35 L140,20 L160,25 L180,15 L200,20 L200,80 L0,80 Z"
                            fill="url(#chartGradient)"
                          />
                        </svg>
                        <div className="absolute top-2 left-2 text-xs text-white/60">NIFTY 50</div>
                        <div className="absolute top-2 right-2 text-xs text-green-400">+0.85%</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="bg-gray-800 rounded-lg p-2 text-xs text-white/80">
                        <div className="text-white/50 mb-1">Balance</div>
                        <div className="font-semibold">₹1,24,532</div>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-2 text-xs text-white/80">
                        <div className="text-white/50 mb-1">P&L</div>
                        <div className="font-semibold text-green-400">+₹7,891</div>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-2 text-xs text-white/80">
                        <div className="text-white/50 mb-1">Margin</div>
                        <div className="font-semibold">₹45,200</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Bottom Row */}
                  <div className="flex gap-2">
                    <button className="flex-1 bg-profit-green text-white text-xs font-semibold py-2 rounded">BUY</button>
                    <button className="flex-1 bg-red-500 text-white text-xs font-semibold py-2 rounded">SELL</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-3 border border-border">
              <div className="w-10 h-10 bg-yellow-accent/20 rounded-full flex items-center justify-center">
                <span className="text-yellow-600 font-bold text-sm">SX</span>
              </div>
              <div>
                <div className="text-sm font-semibold text-deep-blue">STOCKEX</div>
                <div className="text-xs text-muted-foreground">Web • Mobile • Desktop</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

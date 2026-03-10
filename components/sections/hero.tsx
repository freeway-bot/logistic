"use client"

import { useEffect, useState } from "react"
import { ArrowRight, Play, Shield, Zap, Globe, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const stats = [
  { value: "12", label: "услуг под ключ", icon: Shield },
  { value: "500+", label: "довольных клиентов", icon: Zap },
  { value: "30+", label: "стран доставки", icon: Globe },
  { value: "100%", label: "контроль качества", icon: Check },
]

export function Hero() {
  const [counter, setCounter] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prev) => (prev + 1) % 4)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-freeway-blue/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-freeway-purple/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-freeway-blue/5 via-transparent to-freeway-purple/5 rounded-full" />
      </div>

      <div className="container relative mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
            <div className="w-2 h-2 rounded-full bg-freeway-neon animate-pulse" />
            <span className="text-sm font-medium">Экосистема услуг для работы с Китаем</span>
          </div>

          {/* Main headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="block">Ваш партнёр</span>
            <span className="gradient-text">по работе с Китаем</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-white/70 mb-10 max-w-3xl mx-auto">
            От поиска поставщика до доставки товара — 12 услуг в единой экосистеме. 
            Мы не просто перевозим грузы, мы строим ваш бизнес в Китае.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="xl" variant="gradient" className="group">
              Начать сотрудничество
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="xl" variant="outline" className="group">
              <Play className="mr-2 h-5 w-5" />
              Смотреть видео о нас
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className={cn(
                    "glass-effect p-6 rounded-2xl transition-all duration-500",
                    counter === index && "border-freeway-blue/50 scale-105"
                  )}
                >
                  <div className="flex items-center justify-center mb-3">
                    <div className="p-3 rounded-lg bg-white/5">
                      <Icon className="h-6 w-6 text-freeway-neon" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </div>
              )
            })}
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
            <div className="flex flex-col items-center">
              <div className="text-sm text-white/40 mb-2">Листайте вниз</div>
              <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-freeway-neon rounded-full mt-2 animate-bounce" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-20 right-10 w-20 h-20 border border-white/10 rounded-2xl rotate-12 animate-float" />
      <div className="absolute bottom-40 left-10 w-16 h-16 border border-white/10 rounded-full animate-float" style={{ animationDelay: "0.5s" }} />
      <div className="absolute top-40 left-20 w-24 h-24 border border-white/10 rounded-3xl rotate-45 animate-float" style={{ animationDelay: "1.5s" }} />
    </section>
  )
}
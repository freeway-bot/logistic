"use client"

import { useState, useEffect } from "react"
import { Shield, Zap, Globe, Users, Clock, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"

const advantages = [
  {
    icon: Shield,
    title: "10+ лет опыта",
    description: "Работаем с Китаем с 2014 года. Знаем все нюансы местного бизнеса",
    metric: "15 лет",
    color: "from-freeway-blue to-freeway-neon",
  },
  {
    icon: Users,
    title: "Локализованная команда",
    description: "Наши специалисты живут и работают в Китае. Понимаем менталитет и культуру",
    metric: "12 экспертов",
    color: "from-freeway-neon to-freeway-purple",
  },
  {
    icon: Globe,
    title: "Глобальная сеть",
    description: "Партнёры в 30+ странах. Доставляем в любую точку мира",
    metric: "30+ стран",
    color: "from-freeway-purple to-freeway-blue",
  },
  {
    icon: Zap,
    title: "Скорость и эффективность",
    description: "Оптимизированные процессы. Среднее время выполнения заказа — 21 день",
    metric: "21 день",
    color: "from-freeway-blue to-freeway-green",
  },
  {
    icon: TrendingUp,
    title: "Технологии и автоматизация",
    description: "Собственная CRM для отслеживания заказов. Онлайн-доступ 24/7",
    metric: "24/7 доступ",
    color: "from-freeway-green to-freeway-neon",
  },
  {
    icon: Clock,
    title: "Круглосуточная поддержка",
    description: "Поддержка на русском, английском и китайском. Решаем вопросы в любое время",
    metric: "3 языка",
    color: "from-freeway-neon to-freeway-purple",
  },
]

export function Advantages() {
  const [counters, setCounters] = useState([0, 0, 0, 0, 0, 0])
  const [targetValues] = useState([15, 12, 30, 21, 24, 3])

  useEffect(() => {
    const interval = setInterval(() => {
      setCounters(prev => prev.map((val, idx) => {
        if (val < targetValues[idx]) {
          return val + 1
        }
        return val
      }))
    }, 50)

    return () => clearInterval(interval)
  }, [targetValues])

  return (
    <section id="advantages" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
            <div className="w-2 h-2 rounded-full bg-freeway-neon animate-pulse" />
            <span className="text-sm font-medium">Наши преимущества</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Почему <span className="gradient-text">500+ компаний</span> выбирают нас
          </h2>
          <p className="text-xl text-white/70">
            Мы не просто оказываем услуги — мы строим долгосрочные партнёрские отношения
          </p>
        </div>

        {/* Advantages grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon
            return (
              <div
                key={advantage.title}
                className="group relative"
              >
                <div className="relative p-8 rounded-2xl border border-white/10 bg-white/5 overflow-hidden transition-all duration-500 hover:border-white/20 hover:scale-102">
                  {/* Animated background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${advantage.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  
                  {/* Icon */}
                  <div className="relative z-10 mb-6">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${advantage.color} flex items-center justify-center`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="flex items-baseline gap-2 mb-3">
                      <div className="text-4xl font-bold gradient-text">
                        {index < 3 ? `${counters[index]}+` : index === 3 ? `${counters[3]}` : index === 4 ? `${counters[4]}/7` : counters[5]}
                      </div>
                      <div className="text-sm text-white/60">{advantage.metric}</div>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3">{advantage.title}</h3>
                    <p className="text-white/70">{advantage.description}</p>
                  </div>

                  {/* Hover effect line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-freeway-neon to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Floating element */}
                <div className={cn(
                  "absolute -top-3 -right-3 w-6 h-6 rounded-full border border-white/20 transition-all duration-500",
                  "group-hover:scale-150 group-hover:border-freeway-neon"
                )} />
              </div>
            )
          })}
        </div>

        {/* Trust indicators */}
        <div className="rounded-2xl glass-effect p-8 mb-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">98%</div>
              <div className="text-white/70">Клиентов рекомендуют нас</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">24ч</div>
              <div className="text-white/70">Среднее время ответа</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">99.7%</div>
              <div className="text-white/70">Заказов выполнено в срок</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">5.0</div>
              <div className="text-white/70">Средняя оценка клиентов</div>
            </div>
          </div>
        </div>

        {/* Competitive comparison */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-8">FreewayChina vs Традиционные подходы</h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="p-6 rounded-xl border-2 border-freeway-blue/50 bg-freeway-blue/5">
              <div className="text-lg font-bold mb-4">FreewayChina</div>
              <ul className="space-y-3 text-left">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-freeway-green" />
                  <span>Единый ответственный</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-freeway-green" />
                  <span>Полный цикл услуг</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-freeway-green" />
                  <span>Прозрачность на всех этапах</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-freeway-green" />
                  <span>Снижение рисков на 80%</span>
                </li>
              </ul>
            </div>
            
            <div className="p-6 rounded-xl border border-white/10 bg-white/5">
              <div className="text-lg font-bold mb-4">Логистическая компания</div>
              <ul className="space-y-3 text-left">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-freeway-red" />
                  <span>Только доставка</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-freeway-green" />
                  <span>Нужны другие подрядчики</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-freeway-red" />
                  <span>Ограниченная видимость</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-freeway-red" />
                  <span>Высокие риски</span>
                </li>
              </ul>
            </div>
            
            <div className="p-6 rounded-xl border border-white/10 bg-white/5">
              <div className="text-lg font-bold mb-4">Самостоятельная работа</div>
              <ul className="space-y-3 text-left">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-freeway-red" />
                  <span>5+ подрядчиков</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-freeway-red" />
                  <span>Языковой барьер</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-freeway-red" />
                  <span>Нет контроля качества</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-freeway-red" />
                  <span>Максимальные риски</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
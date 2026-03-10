"use client"

import { useState } from "react"
import { MessageSquare, Search, CheckSquare, Package, Truck, Home } from "lucide-react"
import { cn } from "@/lib/utils"

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Консультация",
    description: "Анализируем вашу задачу, определяем требования и бюджет",
    details: [
      "Бесплатная консультация по Zoom/Telegram",
      "Анализ рынка и конкурентов",
      "Определение оптимального подхода",
    ],
    color: "from-freeway-blue to-freeway-neon",
  },
  {
    number: "02",
    icon: Search,
    title: "Поиск поставщика",
    description: "Находим и проверяем подходящих производителей",
    details: [
      "Поиск по 5000+ проверенных фабрик",
      "Предварительные переговоры",
      "Сбор коммерческих предложений",
    ],
    color: "from-freeway-neon to-freeway-purple",
  },
  {
    number: "03",
    icon: CheckSquare,
    title: "Инспекция и проверка",
    description: "Проверяем фабрику, качество и условия производства",
    details: [
      "Выездная инспекция производства",
      "Проверка сертификатов и лицензий",
      "Тестирование образцов продукции",
    ],
    color: "from-freeway-purple to-freeway-blue",
  },
  {
    number: "04",
    icon: Package,
    title: "Закупка и оплата",
    description: "Организуем безопасную сделку и оплату",
    details: [
      "Подготовка и проверка контракта",
      "Организация безопасной оплаты",
      "Контроль производства партии",
    ],
    color: "from-freeway-blue to-freeway-green",
  },
  {
    number: "05",
    icon: Truck,
    title: "Логистика и таможня",
    description: "Организуем доставку и таможенное оформление",
    details: [
      "Выбор оптимального маршрута",
      "Подготовка таможенных документов",
      "Страхование груза",
    ],
    color: "from-freeway-green to-freeway-neon",
  },
  {
    number: "06",
    icon: Home,
    title: "Доставка и отчёт",
    description: "Доставляем товар и предоставляем полный отчёт",
    details: [
      "Отслеживание в реальном времени",
      "Фото/видео отчёт о получении",
      "Анализ результатов проекта",
    ],
    color: "from-freeway-neon to-freeway-purple",
  },
]

export function Process() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section id="process" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
            <div className="w-2 h-2 rounded-full bg-freeway-neon animate-pulse" />
            <span className="text-sm font-medium">Прозрачный процесс</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Как мы работаем: <span className="gradient-text">6 шагов</span> от идеи до результата
          </h2>
          <p className="text-xl text-white/70">
            Полная прозрачность на каждом этапе. Вы всегда знаете, что происходит с вашим заказом
          </p>
        </div>

        {/* Process visualization */}
        <div className="relative mb-16">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent hidden md:block" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-freeway-neon animate-pulse hidden md:block" />

          {/* Steps grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = activeStep === index
              
              return (
                <div
                  key={step.number}
                  className={cn(
                    "relative group cursor-pointer",
                    index % 2 === 0 ? "md:mt-0" : "md:mt-20"
                  )}
                  onClick={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                >
                  {/* Step card */}
                  <div className={cn(
                    "relative p-6 rounded-2xl border-2 transition-all duration-500",
                    isActive
                      ? "border-freeway-blue/50 bg-white/5 scale-105"
                      : "border-white/10 bg-white/3 hover:border-white/20 hover:scale-102"
                  )}>
                    {/* Step number */}
                    <div className="absolute -top-4 -left-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center`}>
                        <span className="text-lg font-bold text-white">{step.number}</span>
                      </div>
                    </div>

                    {/* Icon */}
                    <div className="mb-4">
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-white/70 mb-4">{step.description}</p>

                    {/* Details (shown on active) */}
                    {isActive && (
                      <div className="mt-4 pt-4 border-t border-white/10">
                        <ul className="space-y-2">
                          {step.details.map((detail, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <div className="w-2 h-2 rounded-full bg-freeway-neon mt-2 flex-shrink-0" />
                              <span className="text-sm text-white/80">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Hover indicator */}
                    <div className={cn(
                      "absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-freeway-neon to-transparent transition-opacity duration-300",
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-50"
                    )} />
                  </div>

                  {/* Connection line (mobile) */}
                  {index < steps.length - 1 && (
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-1 h-8 bg-gradient-to-b from-white/10 to-transparent md:hidden" />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Active step details */}
        <div className="rounded-2xl glass-effect p-8 mb-12">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className={`w-20 h-20 rounded-xl bg-gradient-to-br ${steps[activeStep].color} flex items-center justify-center flex-shrink-0`}>
              {(() => {
                const Icon = steps[activeStep].icon
                return <Icon className="h-10 w-10 text-white" />
              })()}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-2">
                <span className="text-2xl font-bold text-white">{steps[activeStep].number}</span>
                <h3 className="text-2xl font-bold">{steps[activeStep].title}</h3>
              </div>
              <p className="text-lg text-white/70 mb-4">{steps[activeStep].description}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {steps[activeStep].details.map((detail, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
                    <div className="w-2 h-2 rounded-full bg-freeway-neon mt-2 flex-shrink-0" />
                    <span className="text-sm">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Process benefits */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-6">Почему наш процесс эффективнее</h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="p-6 rounded-xl bg-white/5">
              <div className="text-3xl font-bold gradient-text mb-2">80%</div>
              <div className="text-white/70">Снижение рисков за счёт проверки каждого этапа</div>
            </div>
            <div className="p-6 rounded-xl bg-white/5">
              <div className="text-3xl font-bold gradient-text mb-2">40%</div>
              <div className="text-white/70">Экономия времени благодаря единому ответственному</div>
            </div>
            <div className="p-6 rounded-xl bg-white/5">
              <div className="text-3xl font-bold gradient-text mb-2">100%</div>
              <div className="text-white/70">Прозрачность — вы видите статус проекта онлайн</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
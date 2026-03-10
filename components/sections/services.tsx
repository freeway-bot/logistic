"use client"

import { useState } from "react"
import { Search, Truck, Package, Building, Plane, Users, FileText, Globe, Shield, Briefcase, Map, MessageSquare } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const services = [
  {
    category: "Поиск и проверка",
    items: [
      {
        icon: Search,
        title: "Поиск поставщиков",
        description: "Находим надёжных производителей по вашим критериям",
        color: "from-freeway-blue to-freeway-neon",
      },
      {
        icon: Shield,
        title: "Инспекция фабрик",
        description: "Проверяем производственные мощности и качество",
        color: "from-freeway-green to-freeway-blue",
      },
      {
        icon: Building,
        title: "Выкуп товаров",
        description: "Покупка товаров у китайских поставщиков",
        color: "from-freeway-purple to-freeway-blue",
      },
      {
        icon: Package,
        title: "Контроль качества",
        description: "Тестирование образцов и проверка партий",
        color: "from-freeway-neon to-freeway-green",
      },
    ],
  },
  {
    category: "Логистика и доставка",
    items: [
      {
        icon: Truck,
        title: "Международная логистика",
        description: "Морские, авиационные и ж/д перевозки",
        color: "from-freeway-blue to-freeway-purple",
      },
      {
        icon: Plane,
        title: "Белая доставка",
        description: "Легальная доставка с полным пакетом документов",
        color: "from-freeway-neon to-freeway-blue",
      },
      {
        icon: Package,
        title: "Карго доставка",
        description: "Консолидация грузов для оптимизации стоимости",
        color: "from-freeway-purple to-freeway-neon",
      },
      {
        icon: Globe,
        title: "Таможенное оформление",
        description: "Подготовка документов и прохождение таможни",
        color: "from-freeway-green to-freeway-blue",
      },
    ],
  },
  {
    category: "Сопровождение бизнеса",
    items: [
      {
        icon: Users,
        title: "Бизнес туры в Китай",
        description: "Организация деловых поездок и встреч",
        color: "from-freeway-blue to-freeway-green",
      },
      {
        icon: Map,
        title: "Сопровождение на выставках",
        description: "Помощь на международных выставках в Китае",
        color: "from-freeway-purple to-freeway-neon",
      },
      {
        icon: MessageSquare,
        title: "Перевод и коммуникация",
        description: "Устный и письменный перевод с китайского",
        color: "from-freeway-neon to-freeway-purple",
      },
      {
        icon: Briefcase,
        title: "Помощь с документами",
        description: "Подготовка виз, контрактов, сертификатов",
        color: "from-freeway-blue to-freeway-purple",
      },
    ],
  },
]

export function Services() {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <section id="services" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
            <div className="w-2 h-2 rounded-full bg-freeway-neon animate-pulse" />
            <span className="text-sm font-medium">Экосистема услуг</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">12 услуг</span> для полного цикла работы с Китаем
          </h2>
          <p className="text-xl text-white/70">
            От первой идеи до доставки товара вашему клиенту — мы сопровождаем каждый этап
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {services.map((category, index) => (
            <button
              key={category.category}
              onClick={() => setActiveCategory(index)}
              className={cn(
                "px-6 py-3 rounded-full font-medium transition-all duration-300",
                activeCategory === index
                  ? "bg-gradient-to-r from-freeway-blue to-freeway-purple text-white shadow-lg"
                  : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
              )}
            >
              {category.category}
            </button>
          ))}
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services[activeCategory].items.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={service.title}
                className="group relative overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${service.color}`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-xs font-medium px-3 py-1 rounded-full bg-white/5">
                      {index + 1 + activeCategory * 4}/12
                    </div>
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="pt-4 border-t border-white/10">
                    <button className="text-sm font-medium text-freeway-neon hover:text-freeway-blue transition-colors">
                      Подробнее →
                    </button>
                  </div>
                </CardContent>
                
                {/* Hover effect */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-freeway-neon to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Ecosystem visualization */}
        <div className="relative rounded-2xl glass-effect p-8 mb-12 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-freeway-blue/10 to-transparent rounded-full -translate-y-32 translate-x-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-freeway-purple/10 to-transparent rounded-full translate-y-32 -translate-x-32" />
          
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-4">Как работает наша экосистема</h3>
            <p className="text-white/70 mb-6 max-w-2xl">
              Все 12 услуг связаны между собой. Например: мы находим поставщика → проверяем фабрику → 
              выкупаем товар → организуем логистику → готовим документы. Вы получаете единого ответственного 
              партнёра вместо 5 разных подрядчиков.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-freeway-green" />
                <span className="text-sm">Снижение рисков на 80%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-freeway-blue" />
                <span className="text-sm">Экономия времени до 60%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-freeway-purple" />
                <span className="text-sm">Прозрачность на всех этапах</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button size="lg" variant="gradient" className="animate-pulse-glow">
            Получить расчёт для вашего проекта
          </Button>
          <p className="text-white/60 mt-4 text-sm">
            Отправьте запрос и получите детальный расчёт стоимости в течение 24 часов
          </p>
        </div>
      </div>
    </section>
  )
}
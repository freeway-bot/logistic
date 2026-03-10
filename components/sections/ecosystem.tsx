"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { 
  Search, Factory, Package, Truck, 
  Globe, FileText, Users, Briefcase,
  Building, Shield, Languages, Plane
} from 'lucide-react'

const services = [
  {
    id: 1,
    icon: Search,
    title: 'Поиск поставщиков',
    description: 'Находим проверенных производителей по вашим критериям',
    category: 'search',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    icon: Factory,
    title: 'Инспекция фабрик',
    description: 'Проверяем производственные мощности и качество',
    category: 'quality',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 3,
    icon: Package,
    title: 'Выкуп товаров',
    description: 'Организуем закупку и контроль оплаты',
    category: 'purchase',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 4,
    icon: Truck,
    title: 'Международная логистика',
    description: 'Доставка любым транспортом: море, воздух, ж/д',
    category: 'logistics',
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 5,
    icon: Globe,
    title: 'Белая доставка',
    description: 'Полное таможенное оформление "под ключ"',
    category: 'logistics',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 6,
    icon: FileText,
    title: 'Подготовка документов',
    description: 'Вся документация для импорта и экспорта',
    category: 'documents',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    id: 7,
    icon: Users,
    title: 'Бизнес туры в Китай',
    description: 'Организация деловых поездок и встреч',
    category: 'support',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 8,
    icon: Briefcase,
    title: 'Сопровождение на выставках',
    description: 'Помощь в участии в международных выставках',
    category: 'support',
    color: 'from-yellow-500 to-amber-500',
  },
  {
    id: 9,
    icon: Building,
    title: 'Сопровождение бизнеса',
    description: 'Комплексная поддержка вашего бизнеса в Китае',
    category: 'support',
    color: 'from-teal-500 to-green-500',
  },
  {
    id: 10,
    icon: Shield,
    title: 'Помощь с визами',
    description: 'Оформление всех типов виз в Китай',
    category: 'documents',
    color: 'from-red-500 to-orange-500',
  },
  {
    id: 11,
    icon: Languages,
    title: 'Перевод',
    description: 'Профессиональный перевод документов и на встречах',
    category: 'support',
    color: 'from-violet-500 to-purple-500',
  },
  {
    id: 12,
    icon: Plane,
    title: 'Карго доставка',
    description: 'Экспресс-доставка небольших партий',
    category: 'logistics',
    color: 'from-sky-500 to-blue-500',
  },
]

const categories = [
  { id: 'all', label: 'Все услуги' },
  { id: 'search', label: 'Поиск и проверка' },
  { id: 'logistics', label: 'Логистика' },
  { id: 'documents', label: 'Документы' },
  { id: 'support', label: 'Сопровождение' },
]

export function Ecosystem() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [hoveredService, setHoveredService] = useState<number | null>(null)
  
  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(service => service.category === activeCategory)

  return (
    <section className="py-20 relative">
      <div className="container">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-freeway-blue/10 border border-freeway-blue/20 mb-4"
          >
            <div className="w-2 h-2 bg-freeway-blue rounded-full animate-pulse" />
            <span className="text-sm font-medium text-freeway-blue">Экосистема услуг</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            12 услуг — единая{' '}
            <span className="gradient-text">экосистема</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/60 max-w-3xl mx-auto"
          >
            От поиска поставщика до доставки товара — все этапы под контролем одного партнёра
          </motion.p>
        </div>
        
        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "px-6 py-3 rounded-full text-sm font-medium transition-all",
                activeCategory === category.id
                  ? "bg-freeway-blue text-white shadow-lg"
                  : "glass-effect hover:bg-white/5"
              )}
            >
              {category.label}
            </button>
          ))}
        </motion.div>
        
        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredServices.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
                className={cn(
                  "relative p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm",
                  "transition-all duration-300 hover:scale-105 hover:border-white/20 hover:bg-white/10",
                  "group cursor-pointer"
                )}
              >
                {/* Gradient background on hover */}
                <div 
                  className={cn(
                    "absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 transition-opacity duration-300",
                    service.color,
                    hoveredService === service.id && "opacity-10"
                  )}
                />
                
                {/* Icon */}
                <div className="relative mb-4">
                  <div className={cn(
                    "w-14 h-14 rounded-xl flex items-center justify-center",
                    "bg-gradient-to-br",
                    service.color
                  )}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-semibold mb-3 relative">
                  {service.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed relative">
                  {service.description}
                </p>
                
                {/* Hover indicator */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center">
                    <div className="w-2 h-2 bg-freeway-neon rounded-full" />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
        
        {/* Ecosystem visualization hint */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 pt-8 border-t border-white/10"
        >
          <p className="text-white/40 text-sm">
            Наведите на услуги, чтобы увидеть связи между ними. Все 12 услуг работают как единая система.
          </p>
        </motion.div>
      </div>
      
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-freeway-blue/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-freeway-purple/5 rounded-full blur-3xl" />
    </section>
  )
}
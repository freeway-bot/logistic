"use client"

import { motion } from 'framer-motion'
import { 
  Users, Globe, Award, Clock,
  CheckCircle, MessageSquare, Building, Shield
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const team = [
  {
    id: 1,
    name: 'Алексей Петров',
    role: 'CEO & Основатель',
    experience: '12 лет в Китае',
    expertise: 'Международная логистика, поставщики',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    name: 'Мария Чжан',
    role: 'Head of China Operations',
    experience: 'Родилась и выросла в Китае',
    expertise: 'Культурный контекст, переговоры',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    name: 'Дмитрий Иванов',
    role: 'Директор по качеству',
    experience: '8 лет инспекций фабрик',
    expertise: 'Контроль качества, сертификация',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 4,
    name: 'Ольга Ли',
    role: 'Юридический директор',
    experience: '10 лет в международном праве',
    expertise: 'Документы, контракты, визы',
    color: 'from-orange-500 to-amber-500',
  },
]

const values = [
  {
    icon: Shield,
    title: 'Надёжность',
    description: 'Мы отвечаем за каждый этап и гарантируем результат',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: CheckCircle,
    title: 'Качество',
    description: 'Строгий контроль на всех этапах — от поиска до доставки',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: MessageSquare,
    title: 'Прозрачность',
    description: 'Полная открытость процессов, отчётов и коммуникации',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Building,
    title: 'Партнёрство',
    description: 'Мы строим долгосрочные отношения, а не разовые сделки',
    color: 'from-orange-500 to-amber-500',
  },
]

export function About() {
  return (
    <section className="py-20 relative">
      <div className="container">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-freeway-neon/10 border border-freeway-neon/20 mb-4"
          >
            <div className="w-2 h-2 bg-freeway-neon rounded-full animate-pulse" />
            <span className="text-sm font-medium text-freeway-neon">О компании</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Кто стоит за{' '}
            <span className="gradient-text">FreewayChina</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/60 max-w-3xl mx-auto"
          >
            Команда экспертов с глубоким пониманием Китая и международного бизнеса
          </motion.p>
        </div>
        
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {[
            { icon: Users, value: '15+', label: 'экспертов в команде' },
            { icon: Globe, value: '30+', label: 'стран доставки' },
            { icon: Award, value: '10+', label: 'лет опыта' },
            { icon: Clock, value: '500+', label: 'проектов' },
          ].map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="p-6 rounded-2xl glass-effect text-center hover:scale-105 transition-transform"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-freeway-blue/20 mb-4">
                  <Icon className="h-6 w-6 text-freeway-blue" />
                </div>
                <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            )
          })}
        </motion.div>
        
        {/* Our story */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">Наша история</h3>
              <div className="space-y-4 text-white/70">
                <p>
                  FreewayChina началась с простой идеи: сделать работу с Китаем простой, предсказуемой и выгодной для российского бизнеса.
                </p>
                <p>
                  Основатель компании, Алексей Петров, провёл 12 лет в Китае, работая в международной логистике. Он видел, как бизнесы сталкиваются с одними и теми же проблемами: языковой барьер, сложности с поиском надёжных поставщиков, непрозрачные логистические цепочки.
                </p>
                <p>
                  В 2016 году мы собрали команду экспертов — русскоязычных специалистов, живущих в Китае, и китайских профессионалов, понимающих российский бизнес. Так родилась экосистема услуг, где клиент получает всё необходимое для работы с Китаем от одного партнёра.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden glass-effect">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-6xl mb-4">🇨🇳 → 🇷🇺</div>
                    <div className="text-xl font-semibold">Строим мосты между бизнесами</div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-freeway-blue animate-float" />
              <div className="absolute -bottom-4 -right-4 w-8 h-8 rounded-full bg-freeway-purple animate-float delay-1000" />
            </div>
          </div>
        </motion.div>
        
        {/* Our values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-center mb-12">Наши ценности</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={index}
                  className="p-6 rounded-2xl glass-effect hover:scale-105 transition-transform group"
                >
                  <div className={cn(
                    "w-14 h-14 rounded-xl flex items-center justify-center mb-6",
                    "bg-gradient-to-br",
                    value.color
                  )}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  
                  <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                  <p className="text-white/60">{value.description}</p>
                  
                  {/* Hover line */}
                  <div className={cn(
                    "mt-4 h-1 w-0 group-hover:w-full transition-all duration-500",
                    "bg-gradient-to-r",
                    value.color
                  )} />
                </div>
              )
            })}
          </div>
        </motion.div>
        
        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-center mb-12">Ключевые эксперты</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div
                key={member.id}
                className="group relative"
              >
                {/* Card */}
                <div className="relative p-6 rounded-2xl glass-effect hover:bg-white/10 transition-all duration-300">
                  {/* Avatar placeholder */}
                  <div className={cn(
                    "w-20 h-20 rounded-xl mb-6 mx-auto",
                    "bg-gradient-to-br",
                    member.color,
                    "flex items-center justify-center text-2xl font-bold text-white"
                  )}>
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  
                  {/* Content */}
                  <div className="text-center">
                    <h4 className="text-xl font-semibold mb-2">{member.name}</h4>
                    <div className="text-freeway-neon font-medium mb-3">{member.role}</div>
                    
                    <div className="space-y-2 text-sm text-white/60">
                      <div className="flex items-center justify-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{member.experience}</span>
                      </div>
                      <div>{member.expertise}</div>
                    </div>
                  </div>
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                {/* Floating element */}
                <div className={cn(
                  "absolute -top-2 -right-2 w-4 h-4 rounded-full",
                  "bg-gradient-to-br",
                  member.color,
                  "opacity-0 group-hover:opacity-100 transition-opacity",
                  "animate-float"
                )} />
              </div>
            ))}
          </div>
        </motion.div>
        
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col items-center gap-6 p-8 rounded-2xl glass-effect max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold">Познакомимся ближе?</h3>
            <p className="text-white/60">
              Запланируйте встречу с нашим экспертом и обсудите ваш проект
            </p>
            <Button size="lg" className="gap-2">
              <MessageSquare className="h-5 w-5" />
              Запланировать консультацию
            </Button>
          </div>
        </motion.div>
      </div>
      
      {/* Background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-freeway-blue/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-freeway-purple/5 rounded-full blur-3xl translate-y-1/2" />
    </section>
  )
}
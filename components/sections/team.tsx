"use client"

import { useState } from "react"
import { Users, Globe, MessageSquare, Briefcase, Award, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const teamMembers = [
  {
    name: "Алексей Петров",
    role: "CEO & Основатель",
    experience: "12 лет в Китае",
    expertise: "Международная логистика, поставщики",
    description: "Жил в Гуанчжоу 8 лет. Знает все ключевые производственные кластеры Китая",
    color: "from-freeway-blue to-freeway-neon",
    stats: ["500+ проектов", "30 стран", "98% успеха"],
  },
  {
    name: "Мария Иванова",
    role: "Head of Quality Control",
    experience: "8 лет в Китае",
    expertise: "Контроль качества, инспекции",
    description: "Сертифицированный аудитор качества. Проверила 200+ фабрик",
    color: "from-freeway-neon to-freeway-purple",
    stats: ["200+ фабрик", "0.5% брак", "100% отчётность"],
  },
  {
    name: "Дмитрий Смирнов",
    role: "Logistics Director",
    experience: "10 лет в логистике",
    expertise: "Таможня, документы, оптимизация",
    description: "Эксперт по таможенному оформлению в РФ, ЕАЭС, Европе",
    color: "from-freeway-purple to-freeway-blue",
    stats: ["5000+ отправок", "99.7% в срок", "30% экономия"],
  },
  {
    name: "Анна Козлова",
    role: "Business Development",
    experience: "6 лет в Китае",
    expertise: "Переговоры, партнёрства",
    description: "Свободно говорит на китайском. Строит долгосрочные отношения с фабриками",
    color: "from-freeway-blue to-freeway-green",
    stats: ["100+ партнёров", "95% retention", "24ч ответ"],
  },
]

const expertiseAreas = [
  {
    icon: Globe,
    title: "Географическое покрытие",
    description: "Команда в Китае + офисы в Москве и Алматы",
    details: ["Гуанчжоу", "Шэньчжэнь", "Иу", "Пекин"],
  },
  {
    icon: MessageSquare,
    title: "Языковая поддержка",
    description: "Общаемся на языке партнёров",
    details: ["Русский", "Китайский", "Английский"],
  },
  {
    icon: Briefcase,
    title: "Отраслевая экспертиза",
    description: "Специализация по ключевым отраслям",
    details: ["Электроника", "Текстиль", "Мебель", "Автозапчасти"],
  },
  {
    icon: Award,
    title: "Сертификаты и лицензии",
    description: "Все необходимые разрешения для работы",
    details: ["Таможенный брокер", "ISO 9001", "Член ТПП Китая"],
  },
]

export function Team() {
  const [activeMember, setActiveMember] = useState(0)

  return (
    <section id="team" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
            <div className="w-2 h-2 rounded-full bg-freeway-neon animate-pulse" />
            <span className="text-sm font-medium">Наша команда</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Эксперты, которые <span className="gradient-text">понимают Китай</span> изнутри
          </h2>
          <p className="text-xl text-white/70">
            Наши специалисты живут и работают в Китае. Мы знаем не только язык, но и культуру ведения бизнеса
          </p>
        </div>

        {/* Team members */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {teamMembers.map((member, index) => (
            <Card
              key={member.name}
              className={cn(
                "cursor-pointer transition-all duration-300",
                activeMember === index && "border-freeway-blue/50 scale-102"
              )}
              onClick={() => setActiveMember(index)}
              onMouseEnter={() => setActiveMember(index)}
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${member.color} flex items-center justify-center`}>
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-medium px-2 py-1 rounded-full bg-white/5">
                      {member.experience}
                    </div>
                  </div>
                </div>
                <CardTitle>{member.name}</CardTitle>
                <CardDescription className="font-medium">{member.role}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-white/70 mb-4">{member.description}</p>
                <div className="space-y-2">
                  {member.stats.map((stat, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-freeway-neon" />
                      <span className="text-sm">{stat}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Active member details */}
        <div className="rounded-2xl glass-effect p-8 mb-12">
          <div className="flex flex-col md:flex-row items-start gap-8">
            <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${teamMembers[activeMember].color} flex items-center justify-center flex-shrink-0`}>
              <Users className="h-12 w-12 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold">{teamMembers[activeMember].name}</h3>
                  <p className="text-lg text-freeway-neon">{teamMembers[activeMember].role}</p>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5">
                  <Clock className="h-4 w-4" />
                  <span>{teamMembers[activeMember].experience}</span>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-bold mb-3">Экспертиза</h4>
                  <p className="text-white/80">{teamMembers[activeMember].expertise}</p>
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-3">Достижения</h4>
                  <div className="flex flex-wrap gap-3">
                    {teamMembers[activeMember].stats.map((stat, index) => (
                      <div key={index} className="px-3 py-1 rounded-full bg-white/5 text-sm">
                        {stat}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <p className="mt-6 text-white/70">{teamMembers[activeMember].description}</p>
            </div>
          </div>
        </div>

        {/* Expertise areas */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8">Наша экспертиза охватывает все аспекты</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertiseAreas.map((area) => {
              const Icon = area.icon
              return (
                <Card key={area.title}>
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-freeway-blue to-freeway-purple flex items-center justify-center mb-4`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{area.title}</CardTitle>
                    <CardDescription>{area.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {area.details.map((detail, index) => (
                        <div
                          key={index}
                          className="px-3 py-1 rounded-full bg-white/5 text-sm"
                        >
                          {detail}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
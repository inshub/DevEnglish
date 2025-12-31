import { BookOpen, Headphones, CreditCard, Trophy, Zap, Calendar } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "多样化课程体系",
    description: "新概念英语、程序员词库、语法教程、专题文章全覆盖",
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/20",
  },
  {
    icon: Headphones,
    title: "智能音频播放",
    description: "连读、点读、听读、跟读多种模式，0.5x-2.0x 速度调节",
    color: "text-terminal-cyan",
    bgColor: "bg-terminal-cyan/10",
    borderColor: "border-terminal-cyan/20",
  },
  {
    icon: CreditCard,
    title: "卡片单词背诵",
    description: "3D 翻转效果，基于 SM-2 算法的智能复习系统",
    color: "text-terminal-yellow",
    bgColor: "bg-terminal-yellow/10",
    borderColor: "border-terminal-yellow/20",
  },
  {
    icon: Trophy,
    title: "成就徽章系统",
    description: "4 大类别 4 种稀有度，收集专属程序员成就",
    color: "text-terminal-pink",
    bgColor: "bg-terminal-pink/10",
    borderColor: "border-terminal-pink/20",
  },
  {
    icon: Zap,
    title: "XP 等级系统",
    description: "从 Hello World 到 Turing Complete，100 级进阶之路",
    color: "text-terminal-purple",
    bgColor: "bg-terminal-purple/10",
    borderColor: "border-terminal-purple/20",
  },
  {
    icon: Calendar,
    title: "每日签到统计",
    description: "连续签到奖励，学习时长追踪，进度可视化",
    color: "text-accent",
    bgColor: "bg-accent/10",
    borderColor: "border-accent/20",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="font-mono text-sm text-primary mb-4">
            {"// 功能特性"}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            为开发者<span className="gradient-text">量身定制</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            结合程序员的思维方式和工作场景，打造最适合开发者的英语学习体验
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative p-6 rounded-2xl border ${feature.borderColor} ${feature.bgColor} backdrop-blur-sm 
                hover:scale-105 transition-all duration-300 hover:shadow-lg cursor-pointer`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4
                group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>

              {/* Hover gradient */}
              <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300
                bg-gradient-to-br from-transparent via-transparent to-${feature.color.replace('text-', '')}/5`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

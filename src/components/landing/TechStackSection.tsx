import { Code, Layers, Database, Palette, Sparkles, Smartphone } from "lucide-react";

const techStack = [
  {
    category: "语言",
    tech: "TypeScript 5.x",
    icon: Code,
    color: "text-terminal-cyan",
  },
  {
    category: "框架",
    tech: "微信小程序原生框架",
    icon: Smartphone,
    color: "text-primary",
  },
  {
    category: "UI 组件",
    tech: "Vant Weapp",
    icon: Palette,
    color: "text-terminal-pink",
  },
  {
    category: "状态管理",
    tech: "自研轻量级方案",
    icon: Layers,
    color: "text-terminal-yellow",
  },
  {
    category: "存储",
    tech: "微信本地存储 API",
    icon: Database,
    color: "text-terminal-purple",
  },
  {
    category: "渲染引擎",
    tech: "Skyline（可选）",
    icon: Sparkles,
    color: "text-accent",
  },
];

const TechStackSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="font-mono text-sm text-terminal-purple mb-4">
            {"// 技术栈"}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">现代技术</span>驱动
          </h2>
          <p className="text-lg text-muted-foreground">
            采用业界领先的技术方案，确保流畅的用户体验
          </p>
        </div>

        {/* Tech stack grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {techStack.map((item, index) => (
            <div
              key={item.category}
              className="group glass-card rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-xl bg-secondary mx-auto mb-4 flex items-center justify-center
                group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <div className="text-xs text-muted-foreground mb-1">
                {item.category}
              </div>
              <div className="font-medium text-foreground text-sm">
                {item.tech}
              </div>
            </div>
          ))}
        </div>

        {/* Code snippet decoration */}
        <div className="mt-16 max-w-2xl mx-auto">
          <div className="glass-card rounded-2xl overflow-hidden">
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
              <div className="w-3 h-3 rounded-full bg-destructive" />
              <div className="w-3 h-3 rounded-full bg-terminal-yellow" />
              <div className="w-3 h-3 rounded-full bg-primary" />
              <span className="ml-4 text-xs text-muted-foreground font-mono">package.json</span>
            </div>
            
            {/* Code content */}
            <div className="p-6 font-mono text-sm">
              <div className="text-muted-foreground">{"{"}</div>
              <div className="pl-4">
                <span className="text-terminal-cyan">"name"</span>
                <span className="text-muted-foreground">: </span>
                <span className="text-terminal-yellow">"dev-english"</span>
                <span className="text-muted-foreground">,</span>
              </div>
              <div className="pl-4">
                <span className="text-terminal-cyan">"description"</span>
                <span className="text-muted-foreground">: </span>
                <span className="text-terminal-yellow">"程序员专属英语学习助手"</span>
                <span className="text-muted-foreground">,</span>
              </div>
              <div className="pl-4">
                <span className="text-terminal-cyan">"features"</span>
                <span className="text-muted-foreground">: [</span>
                <span className="text-terminal-yellow">"gamified"</span>
                <span className="text-muted-foreground">, </span>
                <span className="text-terminal-yellow">"dev-focused"</span>
                <span className="text-muted-foreground">, </span>
                <span className="text-terminal-yellow">"efficient"</span>
                <span className="text-muted-foreground">],</span>
              </div>
              <div className="pl-4">
                <span className="text-terminal-cyan">"status"</span>
                <span className="text-muted-foreground">: </span>
                <span className="text-primary">"production"</span>
              </div>
              <div className="text-muted-foreground">{"}"}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;

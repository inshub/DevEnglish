import { Badge } from "@/components/ui/badge";
import { Star, Award, Target, Flame, Moon, Eye, Zap, Lock } from "lucide-react";

const levels = [
  { name: "Hello World", xp: "0", color: "text-muted-foreground" },
  { name: "Script Kiddie", xp: "500", color: "text-muted-foreground" },
  { name: "Junior Dev", xp: "2,000", color: "text-terminal-cyan" },
  { name: "Full Stack", xp: "10,000", color: "text-terminal-cyan" },
  { name: "Senior Architect", xp: "50,000", color: "text-terminal-purple" },
  { name: "Kernel Hacker", xp: "200,000", color: "text-terminal-purple" },
  { name: "Distinguished", xp: "500,000", color: "text-terminal-yellow" },
  { name: "Turing Complete", xp: "1,000,000", color: "text-terminal-yellow" },
];

const xpRules = [
  { action: "每日签到", xp: "+10 XP", icon: Target },
  { action: "完成课程", xp: "+50 XP", icon: Star },
  { action: "答对题目", xp: "+5 XP", icon: Zap },
  { action: "测验满分", xp: "+20 XP", icon: Award },
  { action: "学习 1 分钟", xp: "+1 XP", icon: Flame },
];

const badges = [
  { name: "git init", desc: "连续签到 7 天", rarity: "common", icon: Target },
  { name: "Steady Ping", desc: "连续签到 30 天", rarity: "rare", icon: Flame },
  { name: "100% Uptime", desc: "连续签到 100 天", rarity: "epic", icon: Award },
  { name: "LTS", desc: "连续签到 365 天", rarity: "legendary", icon: Star },
  { name: "Night Owl", desc: "深夜学习", rarity: "rare", icon: Moon },
  { name: "Eagle Eye", desc: "阅读技能成就", rarity: "epic", icon: Eye },
  { name: "Sudo User", desc: "解锁全部课程", rarity: "legendary", icon: Lock },
  { name: "Fast Learner", desc: "快速学习成就", rarity: "rare", icon: Zap },
];

const GamificationSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="font-mono text-sm text-terminal-yellow mb-4">
            {"// 游戏化激励"}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            让学习像<span className="gradient-text">游戏一样</span>有趣
          </h2>
          <p className="text-lg text-muted-foreground">
            XP 等级系统 + 成就徽章 + 每日签到，激发你的学习动力
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Left - Level System */}
          <div className="flex flex-col">
            <h3 className="text-2xl font-bold flex items-center gap-2 mb-6">
              <Star className="w-6 h-6 text-terminal-yellow" />
              XP 等级系统
            </h3>

            <div className="glass-card rounded-2xl p-6 flex-1 flex flex-col">
              <div className="font-mono text-sm text-muted-foreground mb-4">
                {"// 100 个等级进阶之路"}
              </div>
              <div className="flex-1 flex flex-col justify-between">
                {levels.map((level, index) => (
                  <div key={level.name} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted-foreground w-12">
                        Lv.{index * 12 + 1}
                      </span>
                      <span className={`font-medium ${level.color}`}>
                        {level.name}
                      </span>
                    </div>
                    <span className="font-mono text-sm text-muted-foreground">
                      {level.xp} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Badge System + XP Rules */}
          <div className="flex flex-col">
            {/* Badge System */}
            <h3 className="text-2xl font-bold flex items-center gap-2 mb-6">
              <Award className="w-6 h-6 text-terminal-purple" />
              徽章成就系统
            </h3>

            <div className="glass-card rounded-2xl p-6 mb-6">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="common">普通</Badge>
                <Badge variant="rare">稀有</Badge>
                <Badge variant="epic">史诗</Badge>
                <Badge variant="legendary">传说</Badge>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {badges.map((badge) => (
                  <div
                    key={badge.name}
                    className={`rounded-lg p-3 border transition-all duration-300 hover:scale-[1.02] cursor-pointer bg-secondary/30
                      ${badge.rarity === "common" ? "border-muted-foreground/20" : ""}
                      ${badge.rarity === "rare" ? "border-terminal-cyan/30" : ""}
                      ${badge.rarity === "epic" ? "border-terminal-purple/30" : ""}
                      ${badge.rarity === "legendary" ? "border-terminal-yellow/30" : ""}
                    `}
                  >
                    <div className="flex items-center gap-2">
                      <badge.icon className={`w-4 h-4
                        ${badge.rarity === "common" ? "text-muted-foreground" : ""}
                        ${badge.rarity === "rare" ? "text-terminal-cyan" : ""}
                        ${badge.rarity === "epic" ? "text-terminal-purple" : ""}
                        ${badge.rarity === "legendary" ? "text-terminal-yellow" : ""}
                      `} />
                      <span className="font-mono text-sm text-foreground">{badge.name}</span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1 ml-6">{badge.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* XP Rules */}
            <div className="glass-card rounded-2xl p-6 flex-1">
              <div className="font-mono text-sm text-muted-foreground mb-4">
                {"// XP 获取规则"}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {xpRules.map((rule) => (
                  <div key={rule.action} className="flex items-center gap-3 p-3 rounded-xl border border-primary/20 bg-secondary/30">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <rule.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-foreground">{rule.action}</div>
                      <div className="text-xs text-primary font-mono">{rule.xp}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GamificationSection;

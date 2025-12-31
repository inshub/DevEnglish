import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const scrollToFooter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('footer-qrcode');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-[0.03]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border fade-in-up opacity-0">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">程序员专属英语学习助手</span>
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight fade-in-up opacity-0 stagger-1">
              <span className="gradient-text">Dev</span>
              <span className="text-foreground">English</span>
            </h1>

            {/* Terminal style subtitle */}
            <div className="font-mono text-lg md:text-xl text-muted-foreground fade-in-up opacity-0 stagger-2">
              <span className="text-primary">$</span> learn --mode=
              <span className="text-terminal-cyan">gamified</span> --lang=
              <span className="text-terminal-yellow">english</span>
              <span className="terminal-cursor text-primary">▊</span>
            </div>

            {/* Description */}
            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 fade-in-up opacity-0 stagger-3">
              将英语学习与编程概念相结合，通过 XP 等级系统、成就徽章和科学的记忆算法，
              让每一位开发者都能高效提升英语能力。
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start fade-in-up opacity-0 stagger-4">
              <Button variant="hero" size="xl" onClick={scrollToFooter}>
                立即体验
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="terminal" size="xl" asChild>
                <a href="#features">
                  查看功能
                </a>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 fade-in-up opacity-0 stagger-5">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-primary">300+</div>
                <div className="text-sm text-muted-foreground">程序员专业词汇</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-terminal-cyan">100</div>
                <div className="text-sm text-muted-foreground">等级进阶</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-terminal-yellow">20+</div>
                <div className="text-sm text-muted-foreground">成就徽章</div>
              </div>
            </div>
          </div>

          {/* Right content - QR Code */}
          <div className="flex justify-center lg:justify-end fade-in-up opacity-0 stagger-3" id="hero-qrcode">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-accent/40 rounded-3xl blur-2xl scale-110" />
              
              {/* Card */}
              <div className="relative glass-card rounded-3xl p-8 space-y-6 float-animation">
                {/* Terminal header */}
                <div className="flex items-center gap-2 pb-4 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <div className="w-3 h-3 rounded-full bg-terminal-yellow" />
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="ml-4 text-sm text-muted-foreground font-mono">scan.wechat</span>
                </div>

                {/* QR Code */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-20 blur-xl rounded-2xl" />
                  <img 
                    src="https://dev-english.oss-cn-beijing.aliyuncs.com/miniprogram.jpg" 
                    alt="DevEnglish 小程序码"
                    className="relative w-64 h-64 rounded-2xl border-2 border-primary/30 mx-auto"
                  />
                </div>

                {/* Scan instruction */}
                <div className="text-center space-y-2">
                  <p className="text-foreground font-medium">微信扫码体验</p>
                  <p className="text-sm text-muted-foreground font-mono">
                    <span className="text-primary">{">"}</span> 小程序已上线
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

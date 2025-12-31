import { Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const FooterSection = () => {
  return (
    <footer className="relative py-24 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[120px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* CTA Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            开始你的<span className="gradient-text">英语进阶</span>之旅
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            扫描小程序码，立即体验程序员专属的英语学习方式
          </p>
          
          {/* QR Code mini */}
          <div id="footer-qrcode" className="inline-block glass-card rounded-2xl p-6 mb-8">
            <img 
              src="https://dev-english.oss-cn-beijing.aliyuncs.com/miniprogram.jpg" 
              alt="DevEnglish 小程序码"
              className="w-40 h-40 rounded-xl mx-auto"
            />
            <p className="text-sm text-muted-foreground mt-4 font-mono">
              <span className="text-primary">$</span> scan --app=wechat
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Button variant="hero" size="lg" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <ExternalLink className="w-5 h-5" />
              立即体验
            </Button>
            <Button variant="terminal" size="lg" asChild>
              <a href="https://github.com/inshub/DevEnglish" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5" />
                GitHub
              </a>
            </Button>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="gradient-text font-bold text-lg">DevEnglish</span>
            <span>程序员专属英语学习助手</span>
          </div>
          
          <div className="flex items-center gap-6">
            <span className="font-mono">MIT License</span>
            <span>© 2024 DevEnglish</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;

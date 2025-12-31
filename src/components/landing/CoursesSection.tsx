import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, BookOpen, Code, FileText, MessageCircle } from "lucide-react";

const courses = [
  {
    title: "新概念英语",
    description: "经典教材，循序渐进（第一至四册）",
    icon: BookOpen,
    status: "online",
    items: ["第一册 - 基础入门", "第二册 - 语法突破", "第三册 - 阅读提升", "第四册 - 高级精读"],
  },
  {
    title: "程序员词库",
    description: "程序员 & 计算机专业词汇",
    icon: Code,
    status: "online",
    items: ["300+ 核心词汇", "语境化记忆", "代码注释实例", "技术文档场景"],
  },
  {
    title: "英语语法教程",
    description: "系统梳理语法体系",
    icon: FileText,
    status: "online",
    items: ["时态与语态", "从句结构", "虚拟语气", "高级句型"],
  },
  {
    title: "专题文章",
    description: "Git Commit、README、Code Review 等",
    icon: FileText,
    status: "online",
    items: ["Git Commit 规范", "README 写作", "Code Review 英语", "技术博客写作"],
  },
  {
    title: "英语 900 句",
    description: "日常口语随口练",
    icon: MessageCircle,
    status: "pending",
    items: ["工作场景", "会议沟通", "技术讨论", "远程协作"],
  },
  {
    title: "更多课程",
    description: "持续更新中...",
    icon: Clock,
    status: "pending",
    items: ["面试英语", "技术演讲", "开源协作", "敬请期待"],
  },
];

const CoursesSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="font-mono text-sm text-terminal-cyan mb-4">
            {"// 课程体系"}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            全方位<span className="gradient-text">课程矩阵</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            从基础语法到专业技术英语，覆盖开发者英语学习的全部需求
          </p>
        </div>

        {/* Courses grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <div
              key={course.title}
              className="group relative glass-card rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                  <course.icon className="w-6 h-6 text-primary" />
                </div>
                <Badge variant={course.status === "online" ? "success" : "pending"}>
                  {course.status === "online" ? (
                    <>
                      <CheckCircle className="w-3 h-3 mr-1" />
                      已上线
                    </>
                  ) : (
                    <>
                      <Clock className="w-3 h-3 mr-1" />
                      敬请期待
                    </>
                  )}
                </Badge>
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-2 text-foreground">
                {course.title}
              </h3>
              <p className="text-muted-foreground mb-4">
                {course.description}
              </p>

              {/* Items */}
              <ul className="space-y-2">
                {course.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Decorative line */}
              <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;

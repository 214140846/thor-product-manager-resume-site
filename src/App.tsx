import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronRight, 
  Mail, 
  Linkedin, 
  Github, 
  ExternalLink, 
  CheckCircle2, 
  ArrowRight,
  Menu,
  X,
  Send,
  BarChart3,
  Users,
  Lightbulb,
  Target
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { Project, Skill, Milestone } from "./types";
import heroProfile from "./assets/hero-profile.jpg";

const PROJECTS: Project[] = [
  {
    id: "1",
    title: "AfterShip Returns: 自动化退货规则引擎",
    category: "B2B SaaS / Post-purchase",
    description: "设计并落地高度灵活的退货规则引擎，帮助全球商家实现退货审核自动化。",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
    tags: ["规则引擎", "自动化", "全球化业务"],
    problem: "商家手动审核海量退货请求耗时费力，且容易因人为失误导致资损，同时消费者等待审核的时间过长，严重影响购物体验。",
    solution: "抽象复杂的退货场景，构建基于条件分支（如商品属性、退货原因、客户标签等）的自动化规则引擎，支持自动审批、自动拒绝及自动退款等动作。",
    results: ["商家退货处理效率平均提升 300%", "客服介入率 (Contact Rate) 降低 40%", "规则引擎功能采用率达到 85%"]
  },
  {
    id: "2",
    title: "Exchanges & Store Credit: 挽回流失收入",
    category: "E-commerce / Retention",
    description: "在退货流程中无缝嵌入换货与商店积分选项，将退货转化为复购机会。",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=800",
    tags: ["用户留存", "支付集成", "商业化"],
    problem: "传统的退款流程直接导致商家收入流失（Revenue Loss），且消费者重新购买的摩擦力大，流失率高。",
    solution: "重构退货交互链路，提供“一键换货”和“退款至商店积分（Store Credit）”选项，并支持商家配置积分额外奖励（Bonus）策略以激励留存。",
    results: ["帮助商家平均挽回 20% 的退货收入", "Store Credit 使用率提升 35%", "有效提升了消费者的生命周期价值 (LTV)"]
  },
  {
    id: "3",
    title: "Green Returns: 环保退货与逆向物流优化",
    category: "Logistics / Sustainability",
    description: "结合物流成本测算，提供“保留商品并退款”等环保策略，降低逆向物流成本。",
    image: "https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?auto=format&fit=crop&q=80&w=800",
    tags: ["逆向物流", "环保策略", "成本优化"],
    problem: "对于低价值或大件商品，退货的逆向物流运费和仓储处理成本往往高于商品本身价值，且产生大量不必要的碳排放。",
    solution: "结合实时物流成本测算模型，当退货运费高于设定阈值时，自动触发 Green Returns 策略，允许消费者保留商品并直接获得退款或积分。",
    results: ["为头部商家节省逆向物流成本超 $2M/年", "减少退货运输产生的碳排放约 15%", "显著提升了消费者的品牌好感度与忠诚度"]
  }
];

const SKILLS: Skill[] = [
  { name: "B2B SaaS 产品架构", level: 95, category: "Strategy" },
  { name: "电商售后体验 (Post-purchase)", level: 95, category: "Design" },
  { name: "数据分析与指标拆解", level: 90, category: "Analytics" },
  { name: "敏捷开发与跨部门协作", level: 92, category: "Leadership" },
  { name: "API 与第三方生态集成", level: 88, category: "Strategy" },
  { name: "用户调研与需求洞察", level: 85, category: "Analytics" }
];

const MILESTONES: Milestone[] = [
  { year: "2021 - 至今", title: "Product Manager", company: "AfterShip", description: "负责 AfterShip Returns 核心模块，主导自动化规则引擎、换货等商业化功能的从 0 到 1 及全球化落地。" },
  { year: "2018 - 2021", title: "产品经理", company: "知名电商平台", description: "负责商家后台与订单管理系统 (OMS)，优化千万级订单的处理链路与履约效率。" },
  { year: "2016 - 2018", title: "助理产品经理", company: "互联网科技公司", description: "参与核心业务模块的迭代，通过数据分析驱动用户留存与转化率提升。" }
];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [messages, setMessages] = useState<any[]>([]);

  const fetchMessages = async () => {
    try {
      const response = await fetch("/api/messages");
      if (response.ok) {
        const data = await response.json();
        setMessages(data);
      }
    } catch (error) {
      console.error("Failed to fetch messages:", error);
    }
  };

  useEffect(() => {
    fetchMessages();
    const handleScroll = () => {
      const sections = ["home", "projects", "skills", "experience", "contact"];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("submitting");
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message")
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (response.ok) {
        setFormStatus("success");
        (e.target as HTMLFormElement).reset();
        fetchMessages(); // Refresh the guestbook
        setTimeout(() => setFormStatus("idle"), 3000);
      } else {
        setFormStatus("error");
      }
    } catch (error) {
      setFormStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-[#1A1A1A] selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tighter">
            THOR<span className="text-gray-400">.</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {["home", "projects", "skills", "experience", "contact"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={cn(
                  "text-sm font-medium uppercase tracking-widest transition-colors hover:text-black",
                  activeSection === item ? "text-black" : "text-gray-400"
                )}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-6">
              {["home", "projects", "skills", "experience", "contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-bold uppercase tracking-tighter"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center pt-20 px-6">
          <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-3 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
                Product Manager @ AfterShip
              </div>
              <h1 className="mb-10 flex flex-col relative z-10">
                <span className="text-2xl md:text-3xl font-medium text-gray-500 tracking-[0.2em] mb-4 ml-1">
                  打造世界级的
                </span>
                <span className="text-6xl md:text-[6rem] font-black tracking-tighter leading-[1.1] text-transparent bg-clip-text bg-gradient-to-br from-gray-900 via-gray-800 to-gray-500 drop-shadow-[0_20px_30px_rgba(0,0,0,0.25)] pb-4">
                  电商售后体验
                </span>
              </h1>
              <p className="text-xl text-gray-500 max-w-md mb-10 leading-relaxed">
                你好，我是 Thor。作为 AfterShip 的产品经理，我专注于 Returns（退换货）核心模块，致力于通过自动化与数据驱动，帮助全球商家降低退货成本，为消费者提供无缝的售后体验。
              </p>
              <div className="flex items-center space-x-6">
                <a href="#projects" className="group flex items-center space-x-2 bg-black text-white px-8 py-4 rounded-full font-medium transition-transform hover:scale-105">
                  <span>查看作品集</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <div className="flex space-x-4">
                  <Linkedin className="w-5 h-5 text-gray-400 hover:text-black cursor-pointer transition-colors" />
                  <Github className="w-5 h-5 text-gray-400 hover:text-black cursor-pointer transition-colors" />
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-square"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-gray-200 to-transparent rounded-3xl -rotate-6" />
              <img
                src={heroProfile}
                alt="Thor"
                className="absolute inset-0 w-full h-full object-cover rounded-3xl shadow-2xl transition-all duration-700"
              />
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400 mb-4">Selected Works</h2>
                <h3 className="text-5xl font-bold tracking-tighter">核心项目案例</h3>
              </div>
              <p className="text-gray-500 max-w-sm">
                这里展示了我近期主导的具有代表性的产品项目，涵盖了从市场调研到最终上线的全过程。
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                        <ChevronRight className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{project.category}</div>
                    <h4 className="text-2xl font-bold tracking-tight group-hover:underline underline-offset-4">{project.title}</h4>
                    <p className="text-gray-500 text-sm line-clamp-2">{project.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section - Bento Grid */}
        <section id="skills" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400 mb-16 text-center">Expertise</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="col-span-2 row-span-2 bg-white p-10 rounded-3xl border border-black/5 flex flex-col justify-between">
                <Target className="w-12 h-12 mb-8" />
                <div>
                  <h4 className="text-3xl font-bold tracking-tighter mb-4">全球化 SaaS 架构</h4>
                  <p className="text-gray-500">深耕 B2B SaaS 领域，擅长构建高扩展性的底层架构与规则引擎，满足全球不同规模商家的复杂业务需求。</p>
                </div>
              </div>
              <div className="bg-black text-white p-8 rounded-3xl flex flex-col justify-between">
                <BarChart3 className="w-8 h-8 opacity-50" />
                <h4 className="text-xl font-bold tracking-tight">数据驱动</h4>
              </div>
              <div className="bg-gray-200 p-8 rounded-3xl flex flex-col justify-between">
                <Users className="w-8 h-8 opacity-50" />
                <h4 className="text-xl font-bold tracking-tight">用户研究</h4>
              </div>
              <div className="col-span-2 bg-white p-8 rounded-3xl border border-black/5 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Lightbulb className="w-8 h-8" />
                  <h4 className="text-xl font-bold tracking-tight">敏捷开发与迭代</h4>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-300" />
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-32 px-6 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400 mb-16">Professional Journey</h2>
            <div className="space-y-16">
              {MILESTONES.map((m, i) => (
                <div key={i} className="relative pl-8 border-l border-black/10">
                  <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] rounded-full bg-black" />
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">{m.year}</div>
                  <h4 className="text-2xl font-bold tracking-tight mb-1">{m.title}</h4>
                  <div className="text-sm font-medium text-gray-600 mb-4">{m.company}</div>
                  <p className="text-gray-500 leading-relaxed">{m.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Guestbook Section */}
        <section id="contact" className="py-32 px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400 mb-4">Guestbook</h2>
              <h3 className="text-5xl font-bold tracking-tighter">留言板</h3>
              <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                欢迎留下您的足迹、项目想法或交流建议。您的留言将公开展示在这里。
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Form */}
              <div className="bg-white p-10 rounded-3xl border border-black/5 shadow-sm sticky top-32">
                <h4 className="text-2xl font-bold tracking-tight mb-8">写下留言</h4>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Name</label>
                      <input name="name" required className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-black transition-all" placeholder="您的昵称" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Email</label>
                      <input name="email" type="email" required className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-black transition-all" placeholder="邮箱 (仅用于联系，不公开)" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Message</label>
                    <textarea name="message" required rows={4} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-black transition-all resize-none" placeholder="分享您的想法..." />
                  </div>
                  <button
                    disabled={formStatus === "submitting"}
                    className="w-full bg-black text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-2 hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {formStatus === "submitting" ? (
                      <span>发送中...</span>
                    ) : (
                      <>
                        <span>发布留言</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  {formStatus === "success" && (
                    <p className="text-green-600 text-sm font-medium text-center bg-green-50 py-2 rounded-lg">留言已成功发布！</p>
                  )}
                  {formStatus === "error" && (
                    <p className="text-red-600 text-sm font-medium text-center bg-red-50 py-2 rounded-lg">发布失败，请稍后再试。</p>
                  )}
                </form>
              </div>

              {/* Messages List */}
              <div className="space-y-6">
                <h4 className="text-2xl font-bold tracking-tight mb-8 flex items-center justify-between">
                  <span>最新留言</span>
                  <span className="text-sm font-normal text-gray-400 bg-gray-200 px-3 py-1 rounded-full">{messages.length} 条记录</span>
                </h4>
                
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                  {messages.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-3xl border border-black/5">
                      <Mail className="w-8 h-8 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">还没有人留言，来抢沙发吧！</p>
                    </div>
                  ) : (
                    <AnimatePresence>
                      {messages.map((msg, idx) => (
                        <motion.div
                          key={msg.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="font-bold text-lg">{msg.name}</div>
                            <div className="text-xs text-gray-400">
                              {new Date(msg.created_at).toLocaleDateString('zh-CN', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </div>
                          </div>
                          <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-black/5 text-center">
        <div className="text-xs text-gray-400 uppercase tracking-widest">
          © 2026 Thor. Product Manager @ AfterShip.
        </div>
      </footer>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative h-96">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-12">
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-gray-100 text-[10px] font-bold uppercase tracking-widest rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-5xl font-bold tracking-tighter mb-8">{selectedProject.title}</h2>
                
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <section>
                      <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center">
                        <Target className="w-4 h-4 mr-2" /> 背景与痛点
                      </h4>
                      <p className="text-gray-600 leading-relaxed">{selectedProject.problem}</p>
                    </section>
                    <section>
                      <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center">
                        <Lightbulb className="w-4 h-4 mr-2" /> 解决方案
                      </h4>
                      <p className="text-gray-600 leading-relaxed">{selectedProject.solution}</p>
                    </section>
                  </div>
                  <div className="bg-gray-50 p-8 rounded-3xl">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">核心成果</h4>
                    <ul className="space-y-4">
                      {selectedProject.results.map((result, i) => (
                        <li key={i} className="flex items-start space-x-3">
                          <CheckCircle2 className="w-5 h-5 text-black mt-0.5 shrink-0" />
                          <span className="font-medium">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

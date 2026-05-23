import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Leaf, 
  Menu, 
  X, 
  PlayCircle, 
  Users, 
  Brain, 
  Heart, 
  ShieldCheck, 
  CheckCircle, 
  ChevronDown,
  Quote,
  Link as LinkIcon,
  Share2,
  Home,
  BookOpen,
  UserCheck,
  MessageSquare,
  MapPin,
  Mail,
  Phone,
  Globe,
  GraduationCap,
  Clock,
  Calendar,
  Video,
  Presentation
} from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeModule, setActiveModule] = useState<number | null>(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const modules = [
    {
      id: 0,
      week: "Module 01",
      title: "Cái Tôi trong thời đại A.I",
      content: "Thấu hiểu tầm quan trọng của “Cái Tôi” và cách định vị bản thân trong kỷ nguyên trí tuệ nhân tạo đang thay đổi mọi thứ.",
      color: "border-primary"
    },
    {
      id: 1,
      week: "Module 02",
      title: "Chuyển hóa tổn thương nội tâm",
      content: "Nhận diện và chữa lành những tổn thương cũ để sống an vui, tự tin và đạt được các mục tiêu cuộc sống một cách dễ dàng hơn.",
      color: "border-secondary"
    },
    {
      id: 2,
      week: "Module 03",
      title: "Kiến tạo môi trường màu mỡ",
      content: "Trở thành người đồng hành thấu cảm, xây dựng môi trường lành mạnh để trẻ phát triển cái tôi khỏe mạnh và bản lĩnh.",
      color: "border-primary-container"
    }
  ];

  return (
    <div className="min-h-screen selection:bg-primary/20 selection:text-primary">
      {/* Navigation */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-effect py-1 md:py-3 shadow-sm' : 'bg-transparent py-2 md:py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img 
              src="https://i.postimg.cc/CLtHBLG0/Pea-like-ko-nen-(13).png" 
              alt="Pea-Like Logo" 
              className="h-20 sm:h-32 md:h-[180px] lg:h-[220px] w-auto -mt-4 md:-mt-10"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            {['Trang chủ', 'Lợi ích', 'Chuyên gia', 'Cảm nhận học viên'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-on-surface/70 hover:text-primary font-medium transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a 
              href="https://docs.google.com/forms/d/1t3VztB-E4qmvl6piwSHyvjr6sBCH8DmmoMhf0WoTzgw/edit"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block bg-primary px-8 py-2.5 rounded-full text-on-primary font-bold hover:scale-95 transition-transform editorial-shadow text-center"
            >
              Đăng ký ngay
            </a>
            <button 
              className="md:hidden text-on-surface"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-surface pt-24 px-6 md:hidden"
          >
            <nav className="flex flex-col gap-6 text-center">
              {['Home', 'Benefits', 'Experts', 'Reviews'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-bold text-on-surface"
                >
                  {item}
                </a>
              ))}
              <a 
                href="https://docs.google.com/forms/d/1t3VztB-E4qmvl6piwSHyvjr6sBCH8DmmoMhf0WoTzgw/edit"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary px-8 py-4 rounded-full text-on-primary font-bold text-xl mt-4 text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Đăng ký ngay
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative pt-[280px] pb-24 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial="initial"
              animate="animate"
              variants={staggerContainer}
              className="flex-1 space-y-8 z-10"
            >
              <motion.div variants={fadeInUp} className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold tracking-wider uppercase">
                Khoá học trực tuyến
              </motion.div>
              <motion.h1 variants={fadeInUp} className="text-6xl md:text-8xl font-bold tracking-tight leading-[1] text-on-surface">
                Hành Trình <span className="text-primary italic">Đủ Đầy</span> <br />
                Người Thầy <span className="text-primary italic">Hạnh Phúc</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-xl text-on-surface-variant leading-relaxed max-w-xl">
                Nuôi dưỡng <span className="font-bold text-secondary">Cái Tôi Khoẻ Mạnh</span> - Kiến tạo <span className="font-bold text-primary">Người Thầy Đủ Đầy</span> từ bên trong.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:row gap-4 pt-4">
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="https://docs.google.com/forms/d/1t3VztB-E4qmvl6piwSHyvjr6sBCH8DmmoMhf0WoTzgw/edit"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-10 py-4 rounded-full font-bold text-lg editorial-shadow hover:scale-95 transition-transform text-center"
                  >
                    Đăng ký ngay
                  </a>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex-1 relative"
            >
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="https://i.postimg.cc/7LXk9cY5/ha-nh-tri-nh-du-da-y-(5).png" 
                  alt="Hành Trình Đủ Đầy Banner" 
                  className="w-full h-full object-cover aspect-[16/10]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="py-24 px-6 bg-surface overflow-hidden">
          <div className="max-w-6xl mx-auto space-y-24">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-1 bg-primary/30"></div>
                <span className="text-sm font-bold text-primary uppercase tracking-[0.3em]">Về khóa học</span>
                <div className="h-px flex-1 bg-primary/30"></div>
              </div>

              {/* Block 1: The Struggle */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="font-bold text-on-surface space-y-6 text-lg leading-relaxed order-2 lg:order-1">
                  <p>
                    Là Thầy cô, cha mẹ, bạn luôn yêu trẻ bằng cả trái tim… nhưng có những lúc, bạn lại thấy mình dần mất kết nối, trở nên mệt mỏi, thậm chí mất kiểm soát cảm xúc.
                  </p>
                  <p>
                    Đã bao giờ bạn đứng trước một đứa trẻ, và thay vì sự kiên nhẫn quen thuộc, lại là cảm giác căng thẳng, vô tình lớn tiếng… để rồi sau đó là sự áy náy, tự trách chính mình?
                  </p>
                  <p>
                    Đã bao giờ có những ngày, bạn kết thúc công việc không phải với niềm vui, mà là sự kiệt sức — chỉ mong đến cuối tuần, mong ngày Chủ nhật kéo dài thêm một chút… hay thậm chí có lúc cảm thấy việc nuôi dạy con trẻ trở thành một gánh nặng?
                  </p>
                  <p className="text-primary italic text-xl">
                    “Có phải mình không còn yêu nghề, yêu các con nữa… hay mình đang làm sai điều gì?”
                  </p>
                </div>
                <motion.div 
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative order-1 lg:order-2"
                >
                  <div className="absolute -inset-4 bg-secondary/10 rounded-[40px] rotate-3"></div>
                  <img 
                    src="https://i.postimg.cc/wvHs90V4/z7727324812685-fe061fe40a26dbd54f3d777f2ae456c0.jpg" 
                    alt="Cảm giác quá tải" 
                    className="relative rounded-[32px] shadow-2xl w-full object-cover h-[400px] lg:h-[500px]"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>

              {/* Block 2: The Realization */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-12">
                <motion.div 
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="absolute -inset-4 bg-primary/10 rounded-[40px] -rotate-3"></div>
                  <img 
                    src="https://i.postimg.cc/kGwbDK4c/The-m-tie-u-de-(10).png" 
                    alt="Chứng nhận chuyên gia" 
                    className="relative rounded-[32px] shadow-2xl w-full object-cover h-[400px] lg:h-[500px]"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <div className="space-y-6 text-lg leading-relaxed text-on-surface/80">
                  <p>
                    Sự thật là, rất nhiều cha mẹ và thầy cô không thiếu phương pháp, chỉ là đang quá tải, mãi loay hoay với câu hỏi: <br />
                    <span className="font-bold text-on-surface">“Làm thế nào để vừa khỏe mạnh, vừa có thể nuôi dạy con đủ đầy trong thời đại A.I?”</span>
                  </p>
                  <p>
                    Từ hành trình làm mẹ, làm cô và đồng hành cùng giáo viên Mầm non, Giáo dục Đặc biệt suốt 35 năm, chúng tôi nhận ra một điều: <br />
                    Trước khi học cách nuôi dạy một đứa trẻ khỏe mạnh, có nội lực để sẵn sàng bước vào tương lai, chúng ta cần học cách trở nên <span className="text-primary font-bold">Đủ đầy, khỏe mạnh và hạnh phúc từ bên trong.</span>
                  </p>
                  <p>
                    Thay vì cố gắng trở thành một “Người Thầy đúng chuẩn”, mạnh mẽ ngay cả khi bên trong đã cạn kiệt… có lẽ điều quan trọng hơn là học cách chăm sóc chính mình, bồi đắp lại nguồn năng lượng bên trong.
                  </p>
                  <div className="p-6 bg-surface-container-low rounded-2xl border-l-4 border-primary">
                    <p className="font-bold text-on-surface italic">
                      Đó cũng chính là lý do khóa học <br />
                      “Hành trình đủ đầy – Người Thầy Hạnh phúc” ra đời.
                    </p>
                  </div>
                </div>
              </div>

              {/* Final Message */}
              <div className="max-w-4xl mx-auto text-center pt-12">
                <p className="text-xl font-medium text-on-surface leading-relaxed">
                  Ở tuổi 55, với tất cả những trải nghiệm của cuộc sống, Dung mong muốn được chia sẻ cùng cha mẹ và thầy cô những câu chuyện thật, những công thức đơn giản — để mỗi người có thể ngồi lại với chính mình, kiến tạo hành trình riêng, và từng bước nuôi dưỡng sự <span className="text-primary font-bold whitespace-nowrap">ĐỦ ĐẦY – KHỎE MẠNH – HẠNH PHÚC</span> từ bên trong.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
             

        {/* Benefits Section */}
        <section id="benefits" className="py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-10">
            <div className="text-center mb-20 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Khóa học này sẽ giúp bạn</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">Khóa học này không phải là con đường tắt để bạn thay đổi ngay lập tức, Hành trình đủ đầy chỉ mở ra cho bạn một cánh cửa, để mỗi người có cơ hội trở về với chính mình, thấu hiểu các trạng thái của cái tôi đang vận hành sang một cái tôi khỏe mạnh, đủ đầy và hạnh phúc hơn.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
              {/* Benefit 1 */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-primary text-on-primary p-8 rounded-[3rem] editorial-shadow flex flex-col h-full relative overflow-hidden"
              >
                <div className="relative z-10 space-y-6">
                  <div className="w-12 h-12 bg-white/20 text-white rounded-full flex items-center justify-center shrink-0">
                    <Brain className="w-6 h-6" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold leading-tight">Giải phóng áp lực nội tâm</h3>
                    <p className="text-sm opacity-90 leading-relaxed">Thấu hiểu <span className="font-bold">"nguyên lý tảng băng trôi"</span> để nhận diện và giải phóng những nỗi đau, bất an trong quá khứ, mang lại tâm trí nhẹ nhàng.</p>
                  </div>
                </div>
              </motion.div>

              {/* Benefit 2 */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-primary text-on-primary p-8 rounded-[3rem] editorial-shadow flex flex-col h-full relative overflow-hidden"
              >
                <div className="relative z-10 space-y-6">
                  <div className="w-12 h-12 bg-white/20 text-white rounded-full flex items-center justify-center shrink-0">
                    <Heart className="w-6 h-6" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold leading-tight">Làm chủ cảm xúc vạn năng</h3>
                    <p className="text-sm opacity-90 leading-relaxed">Trang bị các <span className="font-bold">nguyên lý Ánh sáng</span> và <span className="font-bold">Thuận chiều dòng nước</span> để chuyển hóa cảm xúc tiêu cực sang tích cực một cách tự nhiên.</p>
                  </div>
                </div>
              </motion.div>

              {/* Benefit 3 */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-primary text-on-primary p-8 rounded-[3rem] editorial-shadow flex flex-col h-full relative overflow-hidden"
              >
                <div className="relative z-10 space-y-6">
                  <div className="w-12 h-12 bg-white/20 text-white rounded-full flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold leading-tight">Hàn gắn các mối quan hệ</h3>
                    <p className="text-sm opacity-90 leading-relaxed">Thấu hiểu <span className="font-bold">"Con người là vốn quý"</span> để kết nối chân thành, biến xung đột thành thấu cảm và xây dựng nhân duyên bền vững.</p>
                  </div>
                </div>
              </motion.div>

              {/* Benefit 4 */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-primary text-on-primary p-8 rounded-[3rem] relative overflow-hidden flex flex-col h-full"
              >
                <div className="relative z-10 space-y-6">
                  <div className="w-12 h-12 bg-white/20 text-white rounded-full flex items-center justify-center shrink-0">
                    <Leaf className="w-6 h-6" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold leading-tight">Nuôi dưỡng sự đủ đầy</h3>
                    <p className="text-sm opacity-90 leading-relaxed">Hiểu rõ mối liên hệ giữa <span className="font-bold">"bên trong đủ đầy – bên ngoài sung túc"</span> để đạt được sự thịnh vượng và hạnh phúc bền vững.</p>
                  </div>
                </div>
              </motion.div>
              
              {/* Benefit 5 */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-primary text-on-primary p-8 rounded-[3rem] relative overflow-hidden flex flex-col h-full"
              >
                <div className="relative z-10 space-y-6">
                  <div className="w-12 h-12 bg-white/20 text-white rounded-full flex items-center justify-center shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold leading-tight">Xây dựng cuộc sống ý nghĩa</h3>
                    <p className="text-sm opacity-90 leading-relaxed">Duy trì tâm thái Trân trọng biết ơn – Bao dung – An vui thông qua <span className="font-bold">Bản cam kết với chính mình</span> để sống thuận tự nhiên, đủ đầy và lan tỏa giá trị tích cực.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Course Schedule (Updated to 3-column cards) */}
        <section className="pt-24 pb-12 px-6 bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-center text-primary">Thông tin khoá học</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1: Thời gian học */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-secondary rounded-[32px] p-10 text-white text-center flex flex-col items-center gap-6 shadow-xl"
              >
                <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-secondary">
                  <Calendar className="w-12 h-12" />
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-medium opacity-90">Thời gian học</h3>
                  <div className="space-y-3">
                    <p className="text-xl font-bold">Tổng cộng 7 buổi</p>
                    <div className="text-sm space-y-1 opacity-90">
                      <p><span className="font-bold">Buổi mở đầu:</span> 14:30 - 17:30 (19/4/2026)</p>
                      <p><span className="font-bold">Các buổi còn lại:</span> 19:30 - 21:30</p>
                      <p>(8, 12, 15, 18, 20, 23/5/2026)</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Hình thức */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-primary rounded-[32px] p-10 text-white text-center flex flex-col items-center gap-6 shadow-xl"
              >
                <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-primary">
                  <Video className="w-12 h-12" />
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-medium opacity-90">Hình thức</h3>
                  <p className="text-3xl font-bold">Trực tuyến qua Zoom</p>
                </div>
              </motion.div>

              {/* Card 3: Diễn giả chính */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-primary-container rounded-[32px] p-10 text-white text-center flex flex-col items-center gap-6 shadow-xl"
              >
                <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-primary-container">
                  <Presentation className="w-12 h-12" />
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-medium opacity-90">Diễn giả chính</h3>
                  <div className="space-y-3">
                    <p className="text-2xl font-bold">Thạc sĩ Trần Phương Dung</p>
                    <p className="text-sm opacity-90 leading-relaxed">
                      Founder & CEO Pea Like. Chuyên gia lĩnh vực GDMN, GDĐB, Trị liệu tâm lý & chăm sóc sức khỏe tinh thần trẻ em
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Curriculum Section */}
        <section className="pt-12 pb-24 px-6 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-secondary mb-4">Nội dung đào tạo chuyên sâu</h2>
              <p className="text-xl text-on-surface-variant font-medium">Hành trình đủ đầy đi qua 3 giai đoạn chính</p>
            </div>

            {/* Grouped Roadmap & Sessions Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Column 1: PHẦN 1 */}
              <div className="flex flex-col gap-8">
                {/* Phase Header */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-secondary p-8 rounded-2xl text-white shadow-lg flex flex-col items-center text-center gap-4 min-h-[140px] justify-center"
                >
                  <span className="text-sm font-bold opacity-80 tracking-widest">PHẦN 1</span>
                  <h3 className="text-lg font-bold leading-tight">NHẬN DIỆN – HIỂU CÁI TÔI</h3>
                </motion.div>

                {/* Sessions for Phase 1 */}
                {[
                  {
                    title: "BUỔI MỞ ĐẦU",
                    subtitle: "HIỂU “CÁI TÔI” – MỞ RA SỰ ĐỦ ĐẦY",
                    items: [
                      "Hiểu đúng “Cái Tôi” và vai trò trong cuộc sống",
                      "Nhận ra gốc rễ của sự thiếu hụt nội tâm",
                      "Khởi động hành trình trở thành người thầy hạnh phúc"
                    ]
                  },
                  {
                    title: "BUỔI 1",
                    subtitle: "GỐC RỄ CỦA SỰ ĐỦ ĐẦY",
                    items: [
                      "Hiểu Cái Tôi đang vận hành như thế nào",
                      "Nhận diện: Cái Tôi tổn thương – phóng đại – khỏe mạnh",
                      "Nhìn lại hành trình hình thành Cái Tôi từ nhỏ"
                    ]
                  },
                  {
                    title: "BUỔI 2",
                    subtitle: "CÁI TÔI TRONG VÔ THỨC",
                    items: [
                      "Khám phá “tảng băng trôi” tâm trí",
                      "Nhận diện nỗi sợ ẩn sâu: không đủ tốt, bị từ chối, tổn thương cũ",
                      "Hiểu vì sao ta phản ứng ngoài kiểm soát"
                    ]
                  }
                ].map((session, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white border border-outline-variant/30 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-6"
                  >
                    <div className="flex items-center gap-4">
                      <div>
                        <h4 className="text-secondary font-bold text-sm tracking-wider">{session.title}</h4>
                        <h5 className="text-on-surface font-bold leading-tight">{session.subtitle}</h5>
                      </div>
                    </div>
                    <ul className="space-y-3">
                      {session.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-on-surface-variant leading-relaxed">
                          <span className="text-primary mt-1 shrink-0">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 2L13.5 8.5L20 10L14.5 13.5L16 20L12 16.5L8 20L9.5 13.5L4 10L10.5 8.5L12 2Z" />
                            </svg>
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>

              {/* Column 2: PHẦN 2 */}
              <div className="flex flex-col gap-8">
                {/* Phase Header */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="bg-primary p-8 rounded-2xl text-white shadow-lg flex flex-col items-center text-center gap-4 min-h-[140px] justify-center"
                >
                  <span className="text-sm font-bold opacity-80 tracking-widest">PHẦN 2</span>
                  <h3 className="text-lg font-bold leading-tight">CHUYỂN HÓA – LÀM CHỦ CÁI TÔI</h3>
                </motion.div>

                {/* Sessions for Phase 2 */}
                {[
                  {
                    title: "BUỔI 3",
                    subtitle: "KẾT NỐI VỚI CHÍNH MÌNH",
                    items: [
                      "Hiểu điểm chạm cảm xúc",
                      "Học cách quản lý cảm xúc hiệu quả",
                      "Tạo không gian an toàn cho cảm xúc"
                    ]
                  },
                  {
                    title: "BUỔI 4",
                    subtitle: "CHUYỂN HÓA CẢM XÚC",
                    items: [
                      "Nguyên lý “Ánh sáng”: nhận diện để chữa lành.",
                      "Buông kháng cự – không né tránh cảm xúc",
                      "Biến cảm xúc thành tín hiệu dẫn đường."
                    ]
                  }
                ].map((session, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 + 0.1 }}
                    className="bg-white border border-outline-variant/30 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-6"
                  >
                    <div className="flex items-center gap-4">
                      <div>
                        <h4 className="text-secondary font-bold text-sm tracking-wider">{session.title}</h4>
                        <h5 className="text-on-surface font-bold leading-tight">{session.subtitle}</h5>
                      </div>
                    </div>
                    <ul className="space-y-3">
                      {session.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-on-surface-variant leading-relaxed">
                          <span className="text-primary mt-1 shrink-0">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 2L13.5 8.5L20 10L14.5 13.5L16 20L12 16.5L8 20L9.5 13.5L4 10L10.5 8.5L12 2Z" />
                            </svg>
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>

              {/* Column 3: PHẦN 3 */}
              <div className="flex flex-col gap-8">
                {/* Phase Header */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="bg-primary-container p-8 rounded-2xl text-white shadow-lg flex flex-col items-center text-center gap-4 min-h-[140px] justify-center"
                >
                  <span className="text-sm font-bold opacity-80 tracking-widest">PHẦN 3</span>
                  <h3 className="text-lg font-bold leading-tight">KIẾN TẠO SỰ ĐỦ ĐẦY – NGƯỜI THẦY HẠNH PHÚC</h3>
                </motion.div>

                {/* Sessions for Phase 3 */}
                {[
                  {
                    title: "BUỔI 5",
                    subtitle: "CHÌA KHÓA GIAO TIẾP KẾT NỐI",
                    items: [
                      "Giao tiếp không bạo lực – kết nối sâu sắc",
                      "Hiểu nhu cầu phía sau hành vi",
                      "Ứng dụng vào nuôi dạy trẻ"
                    ]
                  },
                  {
                    title: "BUỔI 6",
                    subtitle: "CAM KẾT & DUY TRÌ",
                    items: [
                      "Biến nhận thức thành hành động thực tế",
                      "Xây dựng thói quen “Kaizen 1% mỗi ngày”",
                      "Trở thành người Thầy đủ đầy – hạnh phúc"
                    ]
                  }
                ].map((session, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 + 0.2 }}
                    className="bg-white border border-outline-variant/30 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-6"
                  >
                    <div className="flex items-center gap-4">
                      <div>
                        <h4 className="text-secondary font-bold text-sm tracking-wider">{session.title}</h4>
                        <h5 className="text-on-surface font-bold leading-tight">{session.subtitle}</h5>
                      </div>
                    </div>
                    <ul className="space-y-3">
                      {session.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-on-surface-variant leading-relaxed">
                          <span className="text-primary mt-1 shrink-0">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 2L13.5 8.5L20 10L14.5 13.5L16 20L12 16.5L8 20L9.5 13.5L4 10L10.5 8.5L12 2Z" />
                            </svg>
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Instructor Section */}
        <section id="experts" className="py-24 px-6 bg-surface-container-lowest overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl font-bold text-primary mb-16 text-center">Thông tin chuyên gia</h2>
            
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-3/5 space-y-8">
                <div className="flex flex-col items-center lg:items-start">
                  <motion.div 
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-secondary px-6 py-3 rounded-2xl text-white shadow-lg mb-8"
                  >
                    <GraduationCap className="w-6 h-6" />
                    <span className="text-xl font-bold">Ths: Trần Phương Dung</span>
                  </motion.div>
                </div>

                <ul className="space-y-4">
                {[
                  "Thạc sĩ Lãnh đạo và Quản lý giáo dục – Dalarna University.",
                  "Cử nhân Giáo dục Mầm non – Ha Noi University.",
                  "Cử nhân Giáo dục Đặc biệt – Ritsumeikan University (JICA-JAPAN).",
                  "Cử nhân Trị liệu tâm lý – Pari University.",
                  "Chương trình đào tạo & nghiên cứu chăm sóc sức khỏe tinh thần TEVN – USA University.",
                  "Chuyên gia tư vấn và huấn luyện nội tâm – Mentor WiT.",
                  "Hơn 35 năm kinh nghiệm giáo dục, giáo dục đặc biệt, trị liệu tâm lý, kết nối và chăm sóc SKTT trẻ em.",
                  "Hơn 30 năm sáng lập, điều hành hệ thống trường Mầm non và Đặc biệt.",
                  "Cố vấn chuyên môn của ShoPro – Nhật Bản (5 năm).",
                  "Cố vấn GDĐB của Victoria edu (>5 năm).",
                  "Cố vấn phát triển hơn 20 trường – hệ thống trường Mầm non và Đặc biệt.",
                  "Thành viên sáng lập khoa giáo dục đặc biệt trường CĐSPTW HCM.",
                  "Người sáng lập và Giám đốc của Pea-like Group.",
                  "Chứng nhận đào tạo Zen Leader 1: Lãnh đạo bằng năng lượng và kết nối. "
                ].map((item, index) => (
                  <motion.li 
                    key={index}
                    initial={{ x: -10, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3 text-on-surface-variant text-lg font-medium leading-relaxed"
                  >
                    <span className="text-secondary mt-1.5 shrink-0">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L13.5 8.5L20 10L14.5 13.5L16 20L12 16.5L8 20L9.5 13.5L4 10L10.5 8.5L12 2Z" />
                      </svg>
                    </span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="lg:w-2/5 relative">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                className="relative z-10 w-full aspect-square rounded-full overflow-hidden border-[12px] border-white shadow-2xl"
              >
                 <img 
                  src="https://i.postimg.cc/020sMZ92/z7727328340239-49cfca944912ae94110c8209b83315c2.jpg" 
                  alt="Ms. Phuong Dung Tran" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              
              {/* Vertical Label */}
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
                className="absolute top-1/2 -right-12 -translate-y-1/2 bg-white/90 backdrop-blur-sm px-4 py-8 rounded-full shadow-xl z-20 hidden xl:block"
              >
                <div className="flex flex-col items-center gap-4 [writing-mode:vertical-rl] rotate-180">
                  <span className="text-secondary font-bold text-lg">Ms. Phuong Dung Tran</span>
                  <div className="w-px h-12 bg-secondary/30"></div>
                  <span className="text-on-surface-variant text-sm font-medium">MA. in Leadership & Management Education</span>
                </div>
              </motion.div>

              {/* Background Circle Decoration */}
              <div className="absolute -top-10 -left-10 w-full h-full rounded-full bg-primary/5 -z-0 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Zalo Group CTA */}
      <section className="py-12 bg-surface-container-lowest">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-secondary/5 border-2 border-secondary/10 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 text-center md:text-left"
          >
            <div className="flex-1 space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-primary leading-tight">
                Trải nghiệm buổi học miễn phí
              </h3>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                Nếu bạn quan tâm, mời bạn vào nhóm Zalo cùng chúng tôi để trải nghiệm một buổi <span className="font-bold text-secondary">mở đầu hoàn toàn miễn phí</span>.
              </p>
              <div className="flex items-center gap-3 justify-center md:justify-start text-secondary font-bold">
                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
                <span>Tham gia ngay hôm nay</span>
              </div>
            </div>
            <div className="shrink-0 bg-white p-4 rounded-[2rem] shadow-xl border border-secondary/10">
              <img 
                src="https://i.postimg.cc/XqRdRF23/QR-chi-nh-thu-c.png" 
                alt="Zalo QR Code" 
                className="w-48 h-48 md:w-56 md:h-56 object-contain"
                referrerPolicy="no-referrer"
              />
              <p className="text-[10px] text-center mt-2 text-on-surface-variant/50 uppercase tracking-widest">Quét mã để tham gia</p>
            </div>
          </motion.div>
        </div>
      </section>

        {/* Testimonials */}
        <section id="reviews" className="py-24 bg-surface-container-low overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold">Cảm nhận của thầy cô và phụ huynh </h2>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8">
              <motion.div 
                whileInView={{ y: [20, 0], opacity: [0, 1] }}
                viewport={{ once: true }}
                className="flex-1 bg-surface-container-lowest p-10 rounded-xl shadow-sm relative"
              >
                <Quote className="w-12 h-12 text-primary/10 absolute top-6 left-6" />
                <p className="text-lg leading-relaxed text-on-surface italic mb-8 relative z-10">
                  "Khi em Sò được chẩn đoán RLPTK kèm tăng động và chậm phát triển, gia đình mình rất suy sụp, thiếu kiến thức và đầy lo lắng cho tương lai của con. Thời điểm đó, thông tin về tự kỷ còn rất ít, mình phải tự mò mẫm tìm hiểu và đưa con đi can thiệp nhiều nơi nhưng vẫn chưa tìm được môi trường phù hợp. Cơ duyên đã giúp tôi biết đến Trường Mầm non Ước Mơ và gặp cô Dung. Cô không chỉ tận tâm chia sẻ kiến thức về tự kỷ mà còn kết nối tôi với nhiều giáo viên và cộng đồng phụ huynh giàu kinh nghiệm.Cô Dung rất tâm huyết với nghề, cô nhẹ nhàng tình cảm và rất yêu các em đặc biệt. Em Sò bây giờ rất tình cảm đó cũng là ảnh hưởng từ cách giáo dục của trường Ước Mơ, mà đặc biệt là Cô Dung cùng các cô giáo. Gia đình mình luôn biết ơn cô Dung – người thầy đầu tiên đồng hành cùng mình trên hành trình nuôi dạy con tự kỷ"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden">
                    <img src="https://i.postimg.cc/FssNdhrm/Chi-Hoa-Ti-m.jpg" alt="Student" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <p className="font-bold">Chị Hoa Tím </p>
                    <p className="text-xs text-on-surface-variant uppercase tracking-widest">Phụ huynh bé Sò</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                whileInView={{ y: [20, 0], opacity: [0, 1] }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex-1 bg-surface-container-lowest p-10 rounded-xl shadow-sm md:mt-12 relative"
              >
                <Quote className="w-12 h-12 text-primary/10 absolute top-6 left-6" />
                <p className="text-lg leading-relaxed text-on-surface italic mb-8 relative z-10">
                  "Có cơ duyên được làm việc cùng chị Dung và tìm hiểu về khóa học do chị xây dựng, tôi hiểu vì sao nhiều người nhắc đến chị bằng sự tin cậy hơn là những lời khen hoa mỹ. Ở chị không có sự phô trương; cách chị chia sẻ về giáo dục mầm non, giáo dục đặc biệt và trị liệu tâm lý luôn bắt đầu từ những câu chuyện thật, tình huống thật và những trăn trở rất đời của người làm nghề. Điều tôi trân trọng nhất là cảm giác “được chạm”. Kiến thức trong khóa học không chỉ là lý thuyết mà giúp tôi nhìn trẻ sâu sắc hơn, đặc biệt về cảm xúc và sức khỏe tinh thần. Mỗi nội dung chị truyền đạt đều gắn với trách nhiệm nghề nghiệp và nền tảng nhân văn. Chị làm việc với tinh thần nói thật, làm thật. Sự nhất quán ấy tạo nên một uy tín bền bỉ, và để lại trong người học không chỉ kiến thức mà còn là niềm tin vào giá trị lâu dài của con đường giáo dục chân thành."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden">
                    <img src="https://i.postimg.cc/Dw4VLZR1/A-nh-ma-n-hi-nh-2026-03-28-lu-c-17-54-28.png" alt="Student" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <p className="font-bold">Chị Lụa Vũ</p>
                    <p className="text-xs text-on-surface-variant uppercase tracking-widest">Chuyên gia Giáo dục</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pricing CTA */}
        <section className="py-32 px-6">
          <motion.div 
            whileInView={{ scale: [0.95, 1], opacity: [0, 1] }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto bg-white rounded-xl overflow-hidden editorial-shadow flex flex-col md:flex-row"
          >
            <div className="flex-1 p-12 space-y-6">
              <h2 className="text-4xl font-bold">Đăng ký ngay hôm nay</h2>
              <ul className="space-y-4">
                {[
                  "Thấu hiểu bản thân trong thời đại AI",
                  "Nuôi dưỡng Cái Tôi khỏe mạnh",
                  "Chuyển hóa tổn thương nội tâm",
                  "Kiến tạo môi trường phát triển cho trẻ"
                ].map((text, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-primary" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full md:w-[450px] bg-surface-container-high p-10 flex flex-col justify-center space-y-6">
              <div className="space-y-6 text-left">
                <div className="space-y-3">
                  <p className="text-sm font-bold text-secondary uppercase tracking-wider">Học phí niêm yết</p>
                  <p className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-black text-primary leading-tight whitespace-nowrap">1.990.000 VNĐ</p>
                  <p className="text-[14px] text-on-surface-variant leading-relaxed font-medium">
                    (tặng 1 buổi coaching 1:1 với chuyên gia về lĩnh vực phát triển bản thân, sức khỏe tinh thần, giáo dục đặc biệt, trị liệu tâm lý trẻ em và cha mẹ, thầy cô)
                  </p>
                </div>
              </div>
              
              <a 
                href="https://docs.google.com/forms/d/1t3VztB-E4qmvl6piwSHyvjr6sBCH8DmmoMhf0WoTzgw/edit"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-primary text-on-primary py-4 rounded-full font-bold text-lg hover:bg-primary-container transition-colors shadow-lg text-center"
              >
                Ghi danh ngay
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          {/* Column 1: Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <img 
                src="https://i.postimg.cc/CLtHBLG0/Pea-like-ko-nen-(13).png" 
                alt="Pea-Like Logo" 
                className="h-[220px] w-auto brightness-0 invert -mt-10"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Column 2: Address & Email */}
          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 shrink-0 mt-1" />
              <p className="text-sm leading-relaxed font-medium">
                D3.04, Lô M7, Khu phố Phú Mỹ Hưng - Midtown, Phường Tân Hưng, TP Hồ Chí Minh
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="w-6 h-6 shrink-0" />
              <p className="text-sm font-medium">info@pea-like.edu.vn</p>
            </div>
          </div>

          {/* Column 3: Phone & Website */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <Phone className="w-6 h-6 shrink-0" />
              <p className="text-sm font-medium">0908 478 817 | 0906 932 768</p>
            </div>
            <div className="flex items-center gap-4">
              <Globe className="w-6 h-6 shrink-0" />
              <p className="text-sm font-medium">www.pea-like.edu.vn</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-surface/90 backdrop-blur-lg z-50 border-t border-outline-variant/20">
        <a href="#home" className="flex flex-col items-center gap-1 text-secondary">
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Home</span>
        </a>
        <a href="#benefits" className="flex flex-col items-center gap-1 text-on-surface/40">
          <BookOpen className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Lợi ích</span>
        </a>
        <a href="#experts" className="flex flex-col items-center gap-1 text-on-surface/40">
          <UserCheck className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Chuyên gia</span>
        </a>
        <a href="#reviews" className="flex flex-col items-center gap-1 text-on-surface/40">
          <MessageSquare className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Review</span>
        </a>
      </nav>
    </div>
  );
}

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocation, Link } from "react-router-dom";
import ScrollReveal from "./ScrollReveal";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, ArrowRight, X, BookOpen } from "lucide-react";
import { usePagination } from "@/hooks/usePagination";
import { PaginationControls } from "@/components/common/PaginationControls";

const WHATSAPP = "https://wa.me/967780930635";

const blogPosts = [
  {
    titleKey: "blog.post1.title",
    excerptKey: "blog.post1.excerpt",
    contentKey: "blog.post1.content",
    category: "blog.cat.strategy",
    date: "2026-02-10",
    readTime: 5,
    gradient: "from-primary to-accent",
  },
  {
    titleKey: "blog.post2.title",
    excerptKey: "blog.post2.excerpt",
    contentKey: "blog.post2.content",
    category: "blog.cat.design",
    date: "2026-01-28",
    readTime: 7,
    gradient: "from-accent to-neon-blue",
  },
  {
    titleKey: "blog.post3.title",
    excerptKey: "blog.post3.excerpt",
    contentKey: "blog.post3.content",
    category: "blog.cat.tech",
    date: "2026-01-15",
    readTime: 6,
    gradient: "from-neon-blue to-primary",
  },
  {
    titleKey: "blog.post4.title",
    excerptKey: "blog.post4.excerpt",
    contentKey: "blog.post4.content",
    category: "blog.cat.marketing",
    date: "2026-01-05",
    readTime: 4,
    gradient: "from-primary to-neon-blue",
  },
];

const BlogSection = ({ isHome = false }: { isHome?: boolean }) => {
  const { t, lang } = useLanguage();
  const [expandedPost, setExpandedPost] = useState<number | null>(null);
  
  // Comments state
  const [comments, setComments] = useState<{name: string, text: string, date: string}[]>([]);
  const [newComment, setNewComment] = useState("");

  // Load comments when a post is opened
  const handleOpenPost = (index: number) => {
    setExpandedPost(index);
    const savedComments = localStorage.getItem(`suriix_blog_comments_${index}`);
    if (savedComments) {
      setComments(JSON.parse(savedComments));
    } else {
      setComments([]);
    }
  };

  const handleAddComment = () => {
    if (!newComment.trim() || expandedPost === null) return;
    
    const comment = {
      name: lang === "ar" ? "زائر" : "Visitor", // In a real app this would be the logged in user
      text: newComment.trim(),
      date: new Date().toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", { year: 'numeric', month: 'short', day: 'numeric' })
    };
    
    const updatedComments = [comment, ...comments];
    setComments(updatedComments);
    setNewComment("");
    
    // Save to localStorage so it persists
    localStorage.setItem(`suriix_blog_comments_${expandedPost}`, JSON.stringify(updatedComments));
  };

  const location = useLocation();
  const isDedicatedPage = location.pathname === "/blog" || !isHome;
  const pagination = usePagination(blogPosts, { pageSize: 20 });
  const displayPosts = isHome ? blogPosts.slice(0, 3) : pagination.currentItems;

  return (
    <section id="blog" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            {isDedicatedPage ? (
              <h1 className="text-3xl md:text-5xl font-bold gradient-text mb-4">
                {t("blog.title")}
              </h1>
            ) : (
              <h2 className="text-3xl md:text-5xl font-bold gradient-text mb-4">
                {t("blog.title")}
              </h2>
            )}
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t("blog.subtitle")}
            </p>
          </div>
        </ScrollReveal>

        <div className={`grid gap-6 ${isHome ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}>
          {displayPosts.map((post, i) => (
            <ScrollReveal key={i} delay={i * 0.06}>
              <div
                className="rounded-2xl border border-border bg-card hover:border-[#39218B]/40 dark:hover:border-[#2878D5]/50 overflow-hidden cursor-pointer group transition-colors h-full flex flex-col"
                onClick={() => handleOpenPost(i)}
              >
                {/* Brand top accent line */}
                <div className="h-1 bg-[#39218B] dark:bg-[#B52BD2]/70" />

                <div className="p-6 flex flex-col flex-1 text-start">
                  <span className="self-start text-xs font-medium text-primary bg-secondary border border-border px-3 py-1 rounded-lg">
                    {t(post.category)}
                  </span>

                  <h3 className="text-lg font-bold text-foreground mt-4 mb-2 group-hover:text-primary transition-colors">
                    {t(post.titleKey)}
                  </h3>

                  <p className="text-muted-foreground text-sm mb-5 line-clamp-2 flex-1">
                    {t(post.excerptKey)}
                  </p>

                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
                    <div className="flex items-center gap-3 font-mono tabular-nums">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} /> {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" strokeWidth={1.5} /> {post.readTime} min
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-primary rtl:rotate-180" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Pagination controls with LIMIT 20 */}
        {!isHome && (
          <PaginationControls
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={pagination.goToPage}
            totalItems={pagination.totalItems}
            startIndex={pagination.startIndex}
            endIndex={pagination.endIndex}
            pageSize={pagination.pageSize}
          />
        )}

        {isHome && (
          <div className="flex justify-center mt-10">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2.5 h-11 px-6 rounded-xl font-medium text-sm text-white bg-[#39218B] hover:bg-[#492BA8] border border-[#2878D5]/25 transition-colors cursor-pointer"
            >
              <span>
                {lang === "ar"
                  ? "عرض جميع المقالات"
                  : lang === "zh"
                  ? "查看所有文章"
                  : "View All Blog Posts"}
              </span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={1.5} />
            </Link>
          </div>
        )}
      </div>

      {/* Expanded reading mode */}
      <AnimatePresence>
        {expandedPost !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setExpandedPost(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              className="rounded-2xl border border-border bg-card max-w-2xl w-full max-h-[82vh] overflow-y-auto p-6 sm:p-8 relative text-start"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setExpandedPost(null)}
                aria-label="Close"
                className="absolute top-4 end-4 p-2 rounded-xl hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>

              <div className="h-1 w-16 rounded-full bg-[#39218B] dark:bg-[#B52BD2] mb-5" />

              <span className="text-xs font-medium text-primary bg-secondary border border-border px-3 py-1 rounded-lg">
                {t(blogPosts[expandedPost].category)}
              </span>

              <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-4 mb-2">
                {t(blogPosts[expandedPost].titleKey)}
              </h2>

              <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-muted-foreground mb-6">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />{" "}
                  {blogPosts[expandedPost].date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />{" "}
                  {blogPosts[expandedPost].readTime} min
                </span>
              </div>

              <div className="text-muted-foreground leading-relaxed whitespace-pre-line mb-8">
                {t(blogPosts[expandedPost].contentKey)}
              </div>

              {/* Comments Section */}
              <div className="mt-8 pt-6 border-t border-border">
                <h3 className="text-lg font-bold text-foreground mb-4">{t("blog.comments") || (lang === "ar" ? "التعليقات" : "Comments")}</h3>

                {/* Add Comment */}
                <div className="mb-6 flex flex-col gap-3">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder={lang === "ar" ? "أضف رأيك هنا..." : "Write your opinion here..."}
                    className="w-full bg-secondary/50 border border-border rounded-xl p-3 text-sm text-foreground focus:ring-2 focus:ring-ring focus:border-primary outline-none transition-colors resize-none h-24"
                  />
                  <button
                    type="button"
                    onClick={handleAddComment}
                    disabled={!newComment.trim()}
                    className="self-end h-10 px-5 rounded-xl bg-[#39218B] hover:bg-[#492BA8] text-white disabled:opacity-50 transition-colors text-sm font-medium cursor-pointer"
                  >
                    {lang === "ar" ? "إرسال التعليق" : "Post Comment"}
                  </button>
                </div>

                {/* Display Comments */}
                <div className="space-y-3 max-h-48 overflow-y-auto custom-scrollbar pe-2">
                  {comments.length === 0 ? (
                    <p className="text-muted-foreground text-sm text-center py-4">
                      {lang === "ar" ? "لا توجد تعليقات بعد. كن أول من يشارك برأيه." : "No comments yet. Be the first to share your opinion."}
                    </p>
                  ) : (
                    comments.map((comment, idx) => (
                      <div key={idx} className="bg-secondary/40 border border-border rounded-xl p-4 flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-[#39218B] text-white flex items-center justify-center text-xs font-semibold">
                            {comment.name.charAt(0)}
                          </div>
                          <span className="text-sm font-semibold text-foreground">{comment.name}</span>
                          <span className="text-xs font-mono text-muted-foreground ms-auto">{comment.date}</span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed ps-8">{comment.text}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="mt-8 pt-6 flex items-center justify-center border-t border-border">
                <a
                  href={`${WHATSAPP}?text=${encodeURIComponent(t("blog.cta.message"))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[#39218B] hover:bg-[#492BA8] text-white border border-[#2878D5]/25 font-medium text-sm transition-colors"
                >
                  <BookOpen className="w-4 h-4" strokeWidth={1.5} />
                  <span>{t("blog.cta")}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default BlogSection;

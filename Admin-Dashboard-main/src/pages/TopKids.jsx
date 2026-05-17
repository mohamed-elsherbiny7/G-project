import React, { useState, useMemo } from 'react';
import { Crown, Trophy, Star, Medal, Target, ChevronRight, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { childrenData, getChildTotalScore } from '../data/mockData';

const TopKids = () => {
  const gameLabels = {
    piano: 'بيانو',
    xylophone: 'إكسيليفون',
    puzzle: 'بازل',
    memoryMatching: 'مطابقة الذاكرة',
    animalSounds: 'أصوات الحيوانات',
    ShapeAndShadow: 'الشكل والظل',
    scribble: 'شخبطة',
    animalColoring: 'تلوين الحيوانات',
    drawAndColor: 'رسم وتلوين',
  };

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  const kids = useMemo(() => {
    return [...childrenData]
      .map((child) => {
        const bestGame = child.skills ? Object.entries(child.skills).sort((a, b) => b[1].prg - a[1].prg)[0]?.[0] : null;
        return {
          id: child.id,
          name: child.name,
          totalScore: getChildTotalScore(child),
          avatar: '🧒',
          topGame: gameLabels[bestGame] ?? 'غير محدد',
        };
      })
      .sort((a, b) => b.totalScore - a.totalScore);
  }, [childrenData]);

  const otherKids = useMemo(() => kids.slice(3), [kids]);

  const paginationData = useMemo(() => {
    const totalItems = otherKids.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const safePage = Math.min(currentPage, totalPages);
    const startIndex = (safePage - 1) * pageSize;
    const pageRows = otherKids.slice(startIndex, startIndex + pageSize);
    return { totalItems, totalPages, currentPage: safePage, pageRows, startIndex };
  }, [otherKids, currentPage, pageSize]);

  // حساب أبطال كل لعبة بشكل ديناميكي من البيانات الحقيقية
  const gameHeroes = [
    { key: 'piano', label: 'بيانو', icon: '🎹', color: 'bg-indigo-100 text-indigo-600' },
    { key: 'xylophone', label: 'إكسيليفون', icon: '🎼', color: 'bg-blue-100 text-blue-600' },
    { key: 'puzzle', label: 'بازل', icon: '🧩', color: 'bg-amber-100 text-amber-600' },
    { key: 'memoryMatching', label: 'مطابقة الذاكرة', icon: '🧠', color: 'bg-rose-100 text-rose-600' },
    { key: 'animalSounds', label: 'أصوات الحيوانات', icon: '🦁', color: 'bg-orange-100 text-orange-600' },
    { key: 'ShapeAndShadow', label: 'الشكل والظل', icon: '👤', color: 'bg-slate-100 text-slate-600' },
    { key: 'scribble', label: 'شخبطة', icon: '✏️', color: 'bg-emerald-100 text-emerald-600' },
    { key: 'animalColoring', label: 'تلوين الحيوانات', icon: '🎨', color: 'bg-purple-100 text-purple-600' },
    { key: 'drawAndColor', label: 'رسم وتلوين', icon: '🖌️', color: 'bg-pink-100 text-pink-600' },
  ].map(game => {
    const topKid = [...childrenData].sort((a, b) => (b.skills?.[game.key]?.pts || 0) - (a.skills?.[game.key]?.pts || 0))[0];
    return {
      game: game.label,
      hero: topKid?.name || 'لا يوجد أبطال بعد',
      totalScore: topKid?.skills?.[game.key]?.pts || 0,
      icon: game.icon,
      color: game.color
    };
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const podiumVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: (custom) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: custom * 0.2,
        ease: 'backOut'
      },
    }),
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="p-8 bg-custom-gradient min-h-screen text-right relative overflow-hidden"
      dir="rtl"
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-white/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-white/20 rounded-full blur-[120px] pointer-events-none"></div>

      <header className="mb-10 relative z-10">
        <h2 className="text-3xl font-black text-slate-800 flex items-center gap-3">
          <Crown className="text-amber-500" size={32} />
          لوحة الشرف (الأبطال)
        </h2>
        <p className="text-slate-200 text-sm mt-1 font-bold">أعلى الإنجازات للأطفال المتميزين</p>
      </header>

      {/* منصة التتويج (Top 3) */}
      <div className="flex flex-col md:flex-row items-end justify-center gap-4 mb-16 mt-20 relative z-10">
        {/* المركز الثاني */}
        <motion.div
          custom={1}
          variants={podiumVariants}
          className="w-full md:w-48 bg-white/70 backdrop-blur-xl p-6 rounded-t-[40px] shadow-[0_10px_30px_rgba(0,0,0,0.03)] border-t-4 border-slate-300 border-x border-white text-center relative h-64 flex flex-col justify-center transition-all hover:-translate-y-2 group"
        >
          <div className="absolute -top-12 left-1/2 -translate-x-1/2">
            <div className="w-20 h-20 bg-slate-100 rounded-full border-4 border-white shadow-md flex items-center justify-center text-3xl group-hover:scale-110 transition-transform font-black text-slate-500">{kids[1]?.name?.[0] || '-'}</div>
            <div className="bg-slate-400 text-white w-8 h-8 rounded-full flex items-center justify-center absolute -bottom-2 right-0 font-bold border-2 border-white">2</div>
          </div>
          <h4 className="font-bold text-slate-800 mt-4 text-lg">{kids[1]?.name || '---'}</h4>
          <p className="text-amber-600 font-black text-2xl mt-1">{kids[1]?.totalScore || 0}</p>
          <span className="text-[10px] text-slate-500 font-bold uppercase">نقطة إجمالية</span>
        </motion.div>

        {/* المركز الأول (الأطول) */}
        <motion.div
          custom={0}
          variants={podiumVariants}
          className="w-full md:w-56 bg-white/80 backdrop-blur-2xl p-6 rounded-t-[50px] shadow-[0_20px_40px_rgba(0,0,0,0.08)] border-t-4 border-amber-400 border-x border-white text-center relative h-80 flex flex-col justify-center z-10 transition-all hover:-translate-y-2 group"
        >
          <div className="absolute -top-16 left-1/2 -translate-x-1/2">
            <Crown size={40} className="text-amber-500 mx-auto mb-1 animate-bounce" />
            <div className="w-24 h-24 bg-amber-50 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-4xl group-hover:scale-110 transition-transform font-black text-amber-600">{kids[0]?.name?.[0] || '-'}</div>
            <div className="bg-amber-100 text-white w-10 h-10 rounded-full flex items-center justify-center absolute -bottom-2 right-0 font-bold border-2 border-white text-lg">1</div>
          </div>
          <h4 className="font-black text-slate-800 text-2xl mt-6">{kids[0]?.name || '---'}</h4>
          <p className="text-amber-300 font-black text-4xl mt-1">{kids[0]?.totalScore || 0}</p>
          <span className="text-xs text-slate-500 font-bold bg-white px-3 py-1 rounded-full mt-2 inline-block border border-slate-100 shadow-sm">بطل المؤسسة</span>
        </motion.div>

        {/* المركز الثالث */}
        <motion.div
          custom={2}
          variants={podiumVariants}
          className="w-full md:w-48 bg-white/70 backdrop-blur-xl p-6 rounded-t-[40px] shadow-[0_10px_30px_rgba(0,0,0,0.03)] border-t-4 border-orange-300 border-x border-white text-center relative h-56 flex flex-col justify-center transition-all hover:-translate-y-2 group"
        >
          <div className="absolute -top-12 left-1/2 -translate-x-1/2">
            <div className="w-20 h-20 bg-orange-50 rounded-full border-4 border-white shadow-md flex items-center justify-center text-3xl group-hover:scale-110 transition-transform font-black text-orange-600">{kids[2]?.name?.[0] || '-'}</div>
            <div className="bg-orange-400 text-white w-8 h-8 rounded-full flex items-center justify-center absolute -bottom-2 right-0 font-bold border-2 border-white">3</div>
          </div>
          <h4 className="font-bold text-slate-800 mt-4 text-lg">{kids[2]?.name || '---'}</h4>
          <p className="text-amber-600 font-black text-2xl mt-1">{kids[2]?.totalScore || 0}</p>
          <span className="text-[10px] text-slate-500 font-bold uppercase">نقطة إجمالية</span>
        </motion.div>
      </div>

      {/* أبطال كل لعبة */}
      <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-2 relative z-10">
        <Target className="text-blue-500" />
        أعلى المسجلين في كل لعبة
      </h3>
      <div className="relative z-10 mb-12">
        <div className="hover-scroll-container flex gap-6 pb-6 mask-fade-edges">
          {gameHeroes.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex-shrink-0 w-64 bg-white/70 backdrop-blur-xl p-6 rounded-[30px] shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-white group hover:border-amber-200 transition-all hover:-translate-y-2 hover:bg-white/90"
            >
              <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform shadow-inner`}>
                {item.icon}
              </div>
              <p className="text-slate-500 text-xs font-bold mb-1 tracking-widest">{item.game}</p>
              <h4 className="font-black text-slate-800 text-lg mb-3 truncate">{item.hero}</h4>
              <div className="flex justify-between items-center bg-white/50 px-3 py-1.5 rounded-xl border border-white">
                <span className="text-amber-600 font-black text-lg">{item.totalScore}</span>
                <Medal size={18} className="text-slate-400" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div variants={itemVariants} className="bg-white/70 backdrop-blur-xl rounded-[35px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-white relative z-10 p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-white/60 border-b border-white">
              <tr>
                <th className="p-5 text-slate-600 font-black text-sm uppercase tracking-widest">الترتيب</th>
                <th className="p-5 text-slate-600 font-black text-sm uppercase tracking-widest">الطفل</th>
                <th className="p-5 text-slate-600 font-black text-sm text-center uppercase tracking-widest">أفضل لعبة عنده</th>
                <th className="p-5 text-slate-600 font-black text-sm text-center uppercase tracking-widest">الإجمالي</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white">
              <AnimatePresence mode="wait">
                {paginationData.pageRows.map((kid, index) => (
                  <motion.tr
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    key={kid.id}
                    className="hover:bg-indigo-50/40 transition-all duration-300 group cursor-default"
                  >
                    <td className="p-5 font-black text-slate-400 group-hover:text-indigo-600 transition-colors">#{paginationData.startIndex + index + 4}</td>
                    <td className="p-5 font-black text-slate-800 text-base">{kid.name}</td>
                    <td className="p-5 text-center">
                      <span className="inline-block bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-xs font-black border border-blue-100 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                        {kid.topGame}
                      </span>
                    </td>
                    <td className="p-5 text-center font-black text-slate-800 text-lg">
                      <div className="inline-block group-hover:scale-125 group-hover:text-indigo-600 transition-all duration-300">
                        {kid.totalScore}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* الترقيم (Pagination Controls) */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4 px-4 pb-4">
          <p className="text-sm font-bold text-slate-500">
            عرض {paginationData.pageRows.length} من أصل {paginationData.totalItems} طفل
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={paginationData.currentPage === 1}
              className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-600 disabled:opacity-30 hover:bg-slate-50 transition-colors shadow-sm"
            >
              <ChevronRight size={20} />
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: paginationData.totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 rounded-xl font-black text-sm transition-all ${paginationData.currentPage === page
                      ? 'bg-amber-500 text-white shadow-md scale-110'
                      : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-100'
                    }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage(p => Math.min(paginationData.totalPages, p + 1))}
              disabled={paginationData.currentPage === paginationData.totalPages}
              className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-600 disabled:opacity-30 hover:bg-slate-50 transition-colors shadow-sm"
            >
              <ChevronLeft size={20} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default TopKids;
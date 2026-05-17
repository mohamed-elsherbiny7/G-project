import React, { useState, useMemo } from 'react';
import { Search, Trophy, ArrowUpDown, FileSpreadsheet, FileText, Edit, Trash2, Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { childrenData, parentsData, getChildTotalScore, updateChildrenData } from '../data/mockData';
import { matchesSearch } from '../utils/textSearch';
import * as XLSX from 'xlsx';
import { prepareArabic, exportToPdf } from '../utils/pdfFontLoader';

const ChildrenScores = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'totalPoints', direction: 'desc' });
  const [selectedGame, setSelectedGame] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  const [localChildren, setLocalChildren] = useState(childrenData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [currentChild, setCurrentChild] = useState({
    id: null,
    name: '',
    parent: '',
    parentId: '',
    age: '',
    email: '',
    password: '',
    nationalId: '',
    gender: 'male',
    usageHours: 0,
    skills: {
      piano: { pts: 0 },
      xylophone: { pts: 0 },
      puzzle: { pts: 0 },
      memoryMatching: { pts: 0 },
      animalSounds: { pts: 0 },
      ShapeAndShadow: { pts: 0 },
      scribble: { pts: 0 },
      animalColoring: { pts: 0 },
      drawAndColor: { pts: 0 },
    }
  });

  const games = useMemo(() => [
    { key: 'piano', label: 'بيانو' },
    { key: 'xylophone', label: 'إكسيليفون' },
    { key: 'puzzle', label: 'بازل' },
    { key: 'memoryMatching', label: 'مطابقة الذاكرة' },
    { key: 'animalSounds', label: 'أصوات الحيوانات' },
    { key: 'ShapeAndShadow', label: 'الشكل والظل' },
    { key: 'scribble', label: 'شخبطة' },
    { key: 'animalColoring', label: 'تلوين الحيوانات' },
    { key: 'drawAndColor', label: 'رسم وتلوين' },
  ], []);

  const handleOpenModal = (mode, child = null) => {
    setModalMode(mode);
    if (mode === 'edit' && child) {
      setCurrentChild(child);
    } else {
      setCurrentChild({
        id: Date.now(),
        name: '',
        parent: '',
        parentId: '',
        age: '',
        email: '',
        password: '',
        nationalId: '',
        gender: 'male',
        usageHours: 0,
        skills: Object.fromEntries(games.map(g => [g.key, { pts: 0 }]))
      });
    }
    setIsModalOpen(true);
  };

  const handleSaveChild = () => {
    if (!currentChild.name || !currentChild.parent || !currentChild.email) return;

    let updatedChildren;
    if (!currentChild.parentId) {
      const parent = parentsData.find(p => p.name === currentChild.parent);
      if (parent) currentChild.parentId = parent.id;
    }

    if (modalMode === 'add') {
      updatedChildren = [...localChildren, currentChild];
    } else {
      updatedChildren = localChildren.map(c => c.id === currentChild.id ? currentChild : c);
    }

    setLocalChildren(updatedChildren);
    updateChildrenData(updatedChildren);
    setIsModalOpen(false);
  };

  const handleDeleteChild = (id, e) => {
    e.stopPropagation();
    if (window.confirm('هل أنت متأكد من حذف هذا الطفل؟')) {
      const updatedChildren = localChildren.filter(c => c.id !== id);
      setLocalChildren(updatedChildren);
      updateChildrenData(updatedChildren);
    }
  };

  const requestSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc',
    }));
  };

  const processedData = useMemo(() => {
    let filtered = localChildren
      .map((child) => ({
        ...child,
        parentPhone: parentsData.find((p) => p.id === child.parentId)?.phone ?? '',
      }))
      .filter(
        (item) =>
          matchesSearch(item.name, searchTerm) ||
          matchesSearch(item.parent, searchTerm) ||
          matchesSearch(item.parentPhone, searchTerm)
      );

    if (sortConfig.key) {
      filtered = [...filtered].sort((a, b) => {
        let valA, valB;
        if (sortConfig.key === 'totalPoints') {
          valA = getChildTotalScore(a);
          valB = getChildTotalScore(b);
        } else {
          valA = a.skills[sortConfig.key]?.pts ?? 0;
          valB = b.skills[sortConfig.key]?.pts ?? 0;
        }
        return sortConfig.direction === 'asc' ? valA - valB : valB - valA;
      });
    }

    return filtered;
  }, [searchTerm, sortConfig, localChildren]);

  const handleGameSelect = (e) => {
    const key = e.target.value;
    setSelectedGame(key);
    if (key === 'all') {
      setSortConfig({ key: 'totalPoints', direction: 'desc' });
    } else {
      setSortConfig({ key, direction: 'desc' });
    }
    setCurrentPage(1);
  };

  const paginationData = useMemo(() => {
    const totalItems = processedData.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const safePage = Math.min(currentPage, totalPages);
    const startIndex = (safePage - 1) * pageSize;
    const pageRows = processedData.slice(startIndex, startIndex + pageSize);
    return { totalItems, totalPages, currentPage: safePage, startIndex, pageRows };
  }, [processedData, currentPage]);

  const exportRows = useMemo(() => {
    return processedData.map((row, index) => {
      const result = {
        'الترتيب': index + 1,
        'اسم الطفل': row.name,
        'ولي الأمر': row.parent,
        'ساعات الاستخدام': row.usageHours,
        'إجمالي النقاط': getChildTotalScore(row),
      };
      games.forEach((game) => {
        result[`${game.label}`] = row.skills?.[game.key]?.pts ?? 0;
      });
      return result;
    });
  }, [processedData, games]);

  const handleExportExcel = () => {
    const sheet = XLSX.utils.json_to_sheet(exportRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, sheet, 'Children Scores');
    XLSX.writeFile(workbook, 'children-scores.xlsx');
  };

  const handleExportPdf = () => {
    const gameHeaders = games.map((game) => (
      { text: prepareArabic(`${game.label}`), style: 'tableHeader' }
    )).reverse();

    const tableBody = [
      [
        ...gameHeaders,
        { text: prepareArabic('إجمالي النقاط'), style: 'tableHeader' },
        { text: prepareArabic('ساعات الاستخدام'), style: 'tableHeader' },
        { text: prepareArabic('ولي الأمر'), style: 'tableHeader' },
        { text: prepareArabic('اسم الطفل'), style: 'tableHeader' },
        { text: prepareArabic('م'), style: 'tableHeader' },
      ],
      ...processedData.map((row, index) => [
        ...games.map((game) => (
          { text: (row.skills?.[game.key]?.pts ?? 0).toString(), alignment: 'center' }
        )).reverse(),
        { text: (getChildTotalScore(row) || 0).toString(), alignment: 'center' },
        { text: (row.usageHours || 0).toString(), alignment: 'center' },
        { text: prepareArabic(row.parent || ''), alignment: 'right' },
        { text: prepareArabic(row.name || ''), alignment: 'right' },
        { text: (index + 1).toString(), alignment: 'center' },
      ])
    ];

    const docDefinition = {
      pageOrientation: 'landscape',
      content: [
        { text: prepareArabic('تقرير أداء الأبطال'), style: 'header' },
        { text: `${prepareArabic('تاريخ التقرير:')} ${new Date().toLocaleDateString('ar-EG')}`, style: 'subheader' },
        {
          table: {
            headerRows: 1,
            widths: [...games.map(() => 40), 50, 50, '*', '*', 25],
            body: tableBody,
          },
          layout: {
            fillColor: (rowIndex) => (rowIndex === 0 ? '#4F46E5' : null),
            hLineColor: () => '#EEEEEE',
            vLineColor: () => '#EEEEEE',
            paddingTop: () => 6,
            paddingBottom: () => 6,
          }
        },
      ],
      styles: {
        header: { fontSize: 20, bold: true, margin: [0, 0, 0, 10], alignment: 'center', font: 'Cairo' },
        subheader: { fontSize: 10, margin: [0, 0, 0, 15], alignment: 'right', font: 'Cairo' },
        tableHeader: { bold: true, fontSize: 9, color: 'white', alignment: 'center', font: 'Cairo' },
      },
      defaultStyle: { font: 'Cairo', fontSize: 9 }
    };

    exportToPdf(docDefinition, 'children-report.pdf');
  };

  return (
    <div className="p-6 md:p-10 bg-custom-gradient min-h-screen font-sans text-right relative overflow-hidden" dir="rtl">
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-purple-400/10 rounded-full blur-[120px] pointer-events-none"></div>

      <header className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row justify-between items-end gap-6 relative z-10">
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <Trophy size={24} />
            </div>
            <h2 className="text-3xl font-black text-indigo-950">تحليل أداء الأبطال</h2>
            <button
              onClick={() => handleOpenModal('add')}
              className="mr-auto inline-flex items-center justify-center gap-2 py-3 px-8 rounded-2xl bg-indigo-600 text-white font-black text-sm shadow-[0_4px_20px_rgba(79,70,229,0.3)] hover:bg-indigo-700 hover:shadow-[0_6px_25px_rgba(79,70,229,0.4)] transition-all transform hover:-translate-y-0.5"
            >
              <Plus size={20} />
              إضافة بطل جديد
            </button>
          </div>
          <p className="text-indigo-100 font-bold mr-16 tracking-wide">النقاط ونسبة التقدم لكل مهارة</p>
        </motion.div>

        <div className="w-full md:w-[32rem] space-y-3">
          <div className="relative group">
            <input
              type="text"
              placeholder="ابحث باسم الطفل أو ولي الأمر أو الهاتف..."
              className="w-full pr-12 pl-6 py-4 bg-white/80 backdrop-blur-md rounded-2xl shadow-sm outline-none transition-all font-bold text-slate-800 border border-white focus:border-indigo-400 focus:shadow-xl focus:shadow-indigo-100"
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
            <Search className="absolute right-4 top-4 text-indigo-400/70 group-focus-within:text-indigo-600 transition-colors" size={20} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={selectedGame}
              onChange={handleGameSelect}
              className="w-full bg-white/80 backdrop-blur-md rounded-2xl border border-white py-3 px-4 font-bold text-indigo-950 outline-none focus:border-indigo-400 transition-all shadow-sm"
            >
              <option value="all">كل المهارات (الترتيب بالإجمالي)</option>
              {games.map((game) => (
                <option key={game.key} value={game.key}>
                  {game.label}
                </option>
              ))}
            </select>
            <div className="flex items-center gap-2">
              <button onClick={handleExportExcel} className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-indigo-600 text-white font-black text-sm shadow-md hover:shadow-lg transition-all">
                <FileSpreadsheet size={16} /> Export Excel
              </button>
              <button onClick={handleExportPdf} className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border border-indigo-200 bg-white/80 text-indigo-600 font-black text-sm hover:bg-indigo-50 transition-all">
                <FileText size={16} /> Export PDF
              </button>
            </div>
          </div>
        </div>
      </header>

      <motion.div className="max-w-7xl mx-auto bg-white/60 backdrop-blur-xl rounded-[40px] shadow-[0_10px_40px_rgba(79,70,229,0.12)] border border-white/60 relative z-10">
        <div className="overflow-x-auto rounded-[40px]">
          <div className="min-w-[1400px]">
            {/* Header */}
            <div className="flex bg-indigo-50/30 border-b border-indigo-50/50 sticky top-0 z-30">
              <div className="w-[280px] p-8 flex items-center justify-center text-indigo-900/60 text-base font-black uppercase tracking-widest whitespace-nowrap">الطفل</div>

              {games.map(game => {
                const isSortedActive = sortConfig.key === game.key;
                return (
                  <div
                    key={game.key}
                    onClick={() => requestSort(game.key)}
                    className={`w-[100px] p-4 flex items-center justify-center text-center text-indigo-900/60 text-base font-black uppercase tracking-widest cursor-pointer hover:bg-indigo-50/50 transition-colors select-none ${isSortedActive ? 'bg-indigo-100/40 font-black text-indigo-600' : ''}`}
                  >
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex flex-col items-center gap-2">
                      <span className="flex items-center gap-1">
                        {game.label}
                        <motion.div animate={{ rotate: isSortedActive && sortConfig.direction === 'asc' ? 180 : 0, color: isSortedActive ? "#4f46e5" : "#94a3b8" }}>
                          <ArrowUpDown size={12} className={isSortedActive ? "opacity-100" : "opacity-40"} />
                        </motion.div>
                      </span>
                    </motion.div>
                  </div>
                );
              })}

              <div
                onClick={() => requestSort('totalPoints')}
                className={`w-[140px] p-8 flex items-center justify-center text-center text-indigo-900/60 text-base font-black uppercase tracking-widest cursor-pointer hover:bg-indigo-50/50 transition-colors select-none ${sortConfig.key === 'totalPoints' ? 'bg-indigo-100/40 text-indigo-600' : ''}`}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-1">
                  <span>إجمالي النقاط</span>
                  <motion.div animate={{ rotate: sortConfig.key === 'totalPoints' && sortConfig.direction === 'asc' ? 180 : 0, color: sortConfig.key === 'totalPoints' ? "#4f46e5" : "#94a3b8" }}>
                    <ArrowUpDown size={12} className={sortConfig.key === 'totalPoints' ? "opacity-100" : "opacity-40"} />
                  </motion.div>
                </motion.div>
              </div>
              <div className="flex-1 p-8 text-center text-indigo-900/60 text-xs font-black whitespace-nowrap min-w-[150px]">إجراءات</div>
            </div>

            {/* Body */}
            <div className="divide-y divide-indigo-100/30">
              <AnimatePresence initial={false}>
                {paginationData.pageRows.map((row, index) => (
                  <motion.div
                    key={row.id}
                    layout="position"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ layout: { type: "spring", stiffness: 300, damping: 35 }, opacity: { duration: 0.2 } }}
                    onClick={() => navigate(`/child-profile/${row.id}`, { state: { ...row, rank: paginationData.startIndex + index + 1 } })}
                    className="flex items-center group cursor-pointer transition-all duration-300 hover:bg-white/20"
                  >
                    <div className="w-[280px] p-8 whitespace-nowrap">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-black text-xl shadow group-hover:scale-110 transition-transform">
                          {paginationData.startIndex + index + 1}
                        </div>
                        <div>
                          <p className="font-black text-slate-800 text-lg mb-1 group-hover:text-indigo-600 transition-colors">{row.name}</p>
                          <p className="text-xs text-slate-400 font-bold">ولي الأمر: {row.parent}</p>
                        </div>
                      </div>
                    </div>

                    {games.map(game => {
                      const isSortedActive = sortConfig.key === game.key;
                      return (
                        <div key={game.key} className={`w-[100px] p-4 text-center transition-colors duration-300 ${isSortedActive ? 'bg-indigo-50/40 font-bold' : ''}`}>
                          <div className="group-hover:scale-110 transition-transform">
                            <span className="text-lg font-black text-blue-700">
                              {row.skills?.[game.key]?.pts ?? 0}
                            </span>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">نقطة</p>
                          </div>
                        </div>
                      );
                    })}

                    <div className={`w-[140px] p-8 transition-colors duration-300 ${sortConfig.key === 'totalPoints' ? 'bg-indigo-50/40' : ''}`}>
                      <div className="text-center">
                        <div className={`inline-flex flex-col items-center justify-center w-20 h-20 rounded-full border-4 border-white shadow-inner transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white group-hover:scale-105 group-hover:shadow-[0_6px_20px_rgba(79,70,229,0.35)] ${sortConfig.key === 'totalPoints' ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-950'}`}>
                          <span className="text-2xl font-black ">{getChildTotalScore(row)}</span>
                          <span className="text-[10px] font-bold uppercase opacity-70">نقطة</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 p-8 whitespace-nowrap min-w-[150px]">
                      <div className="flex items-center justify-center gap-2">
                        <button onClick={(e) => { e.stopPropagation(); handleOpenModal('edit', row); }} className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all shadow-sm">
                          <Edit size={18} />
                        </button>
                        <button onClick={(e) => handleDeleteChild(row.id, e)} className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all shadow-sm">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Pagination */}
        <div className="px-8 py-6 border-t border-white/20 flex flex-col md:flex-row gap-4 justify-between items-center">
          <p className="text-sm font-bold text-indigo-900/60">إجمالي الأبطال: {paginationData.totalItems}</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={paginationData.currentPage === 1} className="px-4 py-2 rounded-xl border border-indigo-100 text-indigo-600 bg-white/50 disabled:opacity-40 transition-all font-bold text-sm">السابق</button>
            {Array.from({ length: paginationData.totalPages }, (_, i) => i + 1).map((page) => (
              <button key={page} onClick={() => setCurrentPage(page)} className={`w-10 h-10 rounded-xl text-sm font-black transition-all shadow-sm ${paginationData.currentPage === page ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white' : 'bg-white border border-indigo-50 text-indigo-600'}`}>{page}</button>
            ))}
            <button onClick={() => setCurrentPage((p) => Math.min(paginationData.totalPages, p + 1))} disabled={paginationData.currentPage === paginationData.totalPages} className="px-4 py-2 rounded-xl border border-indigo-100 text-indigo-600 bg-white/50 disabled:opacity-40 transition-all font-bold text-sm">التالي</button>
          </div>
        </div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-white rounded-[30px] p-8 w-full max-w-md shadow-2xl relative">
              <button onClick={() => setIsModalOpen(false)} className="absolute top-6 left-6 text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
              <h3 className="text-2xl font-black text-indigo-950 mb-6">{modalMode === 'add' ? 'إضافة بطل جديد' : 'تعديل بيانات البطل'}</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">اسم الطفل</label>
                  <input type="text" value={currentChild.name} onChange={(e) => setCurrentChild({ ...currentChild, name: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 outline-none transition-all font-bold" placeholder="أدخل اسم الطفل..." />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">اسم ولي الأمر</label>
                  <select value={currentChild.parent} onChange={(e) => { const parent = parentsData.find(p => p.name === e.target.value); setCurrentChild({ ...currentChild, parent: e.target.value, parentId: parent ? parent.id : '' }); }} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 outline-none transition-all font-bold">
                    <option value="">اختر ولي الأمر...</option>
                    {parentsData.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-600 mb-2">السن</label>
                    <input type="number" value={currentChild.age} onChange={(e) => setCurrentChild({ ...currentChild, age: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 outline-none transition-all font-bold" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-600 mb-2">النوع</label>
                    <select value={currentChild.gender} onChange={(e) => setCurrentChild({ ...currentChild, gender: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 font-bold">
                      <option value="male">ولد</option>
                      <option value="female">بنت</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">الرقم القومي</label>
                  <input type="text" value={currentChild.nationalId} onChange={(e) => setCurrentChild({ ...currentChild, nationalId: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 font-bold text-left" dir="ltr" maxLength={14} />
                </div>
              </div>
              <div className="mt-8 flex gap-3">
                <button onClick={handleSaveChild} className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-black">حفظ</button>
                <button onClick={() => setIsModalOpen(false)} className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-black">إلغاء</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChildrenScores;
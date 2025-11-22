import React, { useState, useEffect } from 'react';
import { Book, MessageCircle, GraduationCap, Trophy, User, Star, Menu as MenuIcon, X } from 'lucide-react';
import { Category, UserProgress, ViewState, LessonItem, QuizQuestion } from './types';
import { vocabulary, phrases, grammar, getItemsByCategory } from './data';

// -- Components --

// Header Component
const Header = ({ 
  userProgress, 
  toggleMenu 
}: { 
  userProgress: UserProgress; 
  toggleMenu: () => void 
}) => (
  <header className="bg-emerald-600 text-white p-4 shadow-md sticky top-0 z-50">
    <div className="container mx-auto flex justify-between items-center">
      <div className="flex items-center gap-3">
        <button onClick={toggleMenu} className="md:hidden p-1 hover:bg-emerald-700 rounded">
          <MenuIcon size={24} />
        </button>
        <h1 className="text-xl font-bold flex items-center gap-2">
          <GraduationCap className="text-gold-400" />
          المعلم
        </h1>
      </div>
      
      <div className="flex items-center gap-4 text-sm md:text-base font-medium">
        <div className="flex items-center gap-1 bg-emerald-700 px-3 py-1 rounded-full">
          <Star size={16} className="text-gold-400 fill-gold-400" />
          <span>{userProgress.stars}</span>
        </div>
        <div className="flex items-center gap-1 bg-emerald-700 px-3 py-1 rounded-full">
          <span className="text-gold-400">XP</span>
          <span>{userProgress.xp}</span>
        </div>
        <div className="hidden md:flex items-center gap-1">
          <span className="text-emerald-100">المستوى</span>
          <span className="font-bold text-white">{userProgress.level}</span>
        </div>
      </div>
    </div>
  </header>
);

// Menu Component
const Sidebar = ({ 
  isOpen, 
  onClose, 
  onNavigate 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onNavigate: (view: ViewState) => void 
}) => {
  const menuItems = [
    { icon: User, label: 'الرئيسية', view: 'HOME' as ViewState },
    { icon: Book, label: 'المفردات', category: 'vocabulary' },
    { icon: MessageCircle, label: 'العبارات', category: 'phrases' },
    { icon: GraduationCap, label: 'القواعد', category: 'grammar' },
    { icon: Trophy, label: 'اختبار شامل', view: 'QUIZ_SETUP' as ViewState },
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-64 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
        <div className="p-4 border-b flex justify-between items-center bg-emerald-50">
          <h2 className="font-bold text-emerald-800">القائمة</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-red-500">
            <X size={24} />
          </button>
        </div>
        <div className="p-4 flex flex-col gap-2">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                if (item.view) onNavigate(item.view);
                // Special handling for categories would go here if sidebar was main nav
                onClose();
              }}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-emerald-50 text-gray-700 transition-colors text-right"
            >
              <item.icon size={20} className="text-emerald-600" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

// Home View
const HomeView = ({ onNavigate }: { onNavigate: (view: ViewState, category?: Category) => void }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 max-w-4xl mx-auto animate-fade-in">
    <div 
      onClick={() => onNavigate('LESSON_SELECT', 'vocabulary')}
      className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer border-2 border-transparent hover:border-emerald-200 group"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-blue-100 rounded-xl group-hover:scale-110 transition-transform">
          <Book className="text-blue-600" size={32} />
        </div>
        <span className="text-gray-400 text-sm">50+ كلمة</span>
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">دروس المفردات</h3>
      <p className="text-gray-600 text-sm">تعلم أسماء الحيوانات، الألوان، الطعام والمزيد.</p>
    </div>

    <div 
      onClick={() => onNavigate('LESSON_SELECT', 'phrases')}
      className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer border-2 border-transparent hover:border-emerald-200 group"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-purple-100 rounded-xl group-hover:scale-110 transition-transform">
          <MessageCircle className="text-purple-600" size={32} />
        </div>
        <span className="text-gray-400 text-sm">20+ عبارة</span>
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">دروس العبارات</h3>
      <p className="text-gray-600 text-sm">تعلم كيف تحيي الناس وتعبر عن نفسك.</p>
    </div>

    <div 
      onClick={() => onNavigate('LESSON_SELECT', 'grammar')}
      className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer border-2 border-transparent hover:border-emerald-200 group"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-orange-100 rounded-xl group-hover:scale-110 transition-transform">
          <GraduationCap className="text-orange-600" size={32} />
        </div>
        <span className="text-gray-400 text-sm">أساسيات</span>
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">دروس القواعد</h3>
      <p className="text-gray-600 text-sm">تعلم الضمائر والأزمنة البسيطة.</p>
    </div>

    <div 
      onClick={() => onNavigate('QUIZ_SETUP')}
      className="bg-gradient-to-br from-emerald-500 to-emerald-700 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer text-white group"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-white/20 rounded-xl group-hover:scale-110 transition-transform">
          <Trophy className="text-white" size={32} />
        </div>
        <span className="text-emerald-100 text-sm">تحدي</span>
      </div>
      <h3 className="text-xl font-bold mb-2">اختبار شامل</h3>
      <p className="text-emerald-100 text-sm">اختبر معلوماتك في كل ما تعلمته.</p>
    </div>
  </div>
);

// Lesson Selector
const LessonSelector = ({ 
  category, 
  onSelect 
}: { 
  category: Category; 
  onSelect: (subCat: string | null) => void 
}) => {
  const items = getItemsByCategory(category);
  // Group by subCategory
  const subCategories = Array.from(new Set(items.map(i => i.subCategory || 'General')));

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <button 
        onClick={() => onSelect(null)} // Go back
        className="mb-6 text-emerald-600 hover:underline flex items-center gap-2 font-medium"
      >
        ← العودة للقائمة
      </button>
      
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        {category === 'vocabulary' && 'اختر مجموعة الكلمات'}
        {category === 'phrases' && 'مجموعات العبارات'}
        {category === 'grammar' && 'دروس القواعد'}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {subCategories.map(sub => (
          <button
            key={sub}
            onClick={() => onSelect(sub)}
            className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md border border-gray-100 hover:border-emerald-300 transition-all text-center"
          >
            <h3 className="text-lg font-bold text-gray-800">{sub === 'General' ? 'عام' : sub}</h3>
            <p className="text-sm text-gray-500 mt-2">
              {items.filter(i => (i.subCategory || 'General') === sub).length} عنصر
            </p>
          </button>
        ))}
        <button
            onClick={() => onSelect('ALL')}
            className="bg-emerald-50 p-6 rounded-xl shadow-sm hover:shadow-md border border-emerald-100 hover:border-emerald-300 transition-all text-center"
          >
            <h3 className="text-lg font-bold text-emerald-800">عرض الكل</h3>
            <p className="text-sm text-emerald-600 mt-2">كل الدروس</p>
          </button>
      </div>
    </div>
  );
};

// Lesson Viewer
const LessonViewer = ({ 
  items, 
  onFinish,
  onBack
}: { 
  items: LessonItem[]; 
  onFinish: () => void; 
  onBack: () => void;
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  const currentItem = items[currentIndex];

  useEffect(() => {
    // Auto speak when slide changes? Maybe too annoying. Let's keep it manual.
  }, [currentIndex]);

  const handleNext = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onFinish();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const progress = ((currentIndex + 1) / items.length) * 100;

  return (
    <div className="max-w-2xl mx-auto p-6 min-h-[80vh] flex flex-col">
       <div className="flex justify-between items-center mb-6">
         <button onClick={onBack} className="text-gray-500 hover:text-gray-800">خروج</button>
         <div className="w-full max-w-xs bg-gray-200 rounded-full h-2.5 mx-4" dir="ltr">
            <div className="bg-emerald-600 h-2.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
         </div>
         <span className="text-sm text-gray-500">{currentIndex + 1}/{items.length}</span>
       </div>

       <div className="flex-1 flex flex-col items-center justify-center">
         <div className="bg-white w-full p-12 rounded-3xl shadow-lg text-center border-b-8 border-gray-100 relative overflow-hidden">
            <span className="absolute top-4 right-4 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
              {currentItem.subCategory || 'Lesson'}
            </span>

            <h2 className="text-5xl font-bold text-gray-800 mb-4 font-sans">{currentItem.en}</h2>
            
            <button 
              onClick={() => speak(currentItem.en)}
              className="inline-flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-600 px-6 py-2 rounded-full transition-colors mb-8"
            >
              <span className="text-lg">استمع</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
            </button>

            <div className="h-px w-full bg-gray-100 mb-8"></div>

            <h3 className="text-4xl font-bold text-emerald-600 font-sans" dir="rtl">{currentItem.ar}</h3>
         </div>
       </div>

       <div className="flex justify-between mt-8 gap-4">
         <button 
           onClick={handlePrev}
           disabled={currentIndex === 0}
           className={`flex-1 py-4 rounded-xl font-bold text-lg transition-colors ${currentIndex === 0 ? 'bg-gray-100 text-gray-300' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
         >
           السابق
         </button>
         <button 
           onClick={handleNext}
           className="flex-1 bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
         >
           {currentIndex === items.length - 1 ? 'إتمام الدرس' : 'التالي'}
         </button>
       </div>
    </div>
  );
};

// Quiz Component
const QuizEngine = ({ 
  items, 
  onComplete, 
  onExit 
}: { 
  items: LessonItem[]; 
  onComplete: (score: number, total: number) => void; 
  onExit: () => void 
}) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  useEffect(() => {
    // Generate questions
    const qs: QuizQuestion[] = items.map(item => {
      const isEngToArabic = Math.random() > 0.5;
      const correct = isEngToArabic ? item.ar : item.en;
      const questionText = isEngToArabic ? item.en : item.ar;
      
      // Generate distractors
      const otherItems = items.filter(i => i.id !== item.id);
      // Shuffle and pick 3
      const distractors = otherItems
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .map(i => isEngToArabic ? i.ar : i.en);
      
      const options = [...distractors, correct].sort(() => 0.5 - Math.random());

      return {
        question: questionText,
        correctAnswer: correct,
        options,
        type: 'multiple-choice'
      };
    });
    
    // Shuffle questions
    setQuestions(qs.sort(() => 0.5 - Math.random()));
  }, [items]);

  const handleOptionClick = (option: string) => {
    if (isAnswered) return;
    
    setSelectedOption(option);
    setIsAnswered(true);
    
    const correct = option === questions[currentIndex].correctAnswer;
    if (correct) {
      setScore(s => s + 1);
      setFeedback('correct');
      // Play sound
      const audio = new Audio('data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU'); // Placeholder for simple beep
      // For now, we just use visual feedback
    } else {
      setFeedback('wrong');
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setFeedback(null);
    } else {
      onComplete(score, questions.length);
    }
  };

  if (questions.length === 0) return <div className="p-10 text-center">Loading Quiz...</div>;

  const currentQ = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto p-6 min-h-[80vh] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <button onClick={onExit} className="text-gray-500">خروج</button>
        <div className="w-full bg-gray-200 rounded-full h-2.5 mx-4" dir="ltr">
          <div className="bg-amber-500 h-2.5 rounded-full transition-all" style={{ width: `${progress}%` }}></div>
        </div>
        <span className="font-bold text-amber-600">{score}</span>
      </div>

      <div className="flex-1">
        <div className="text-center mb-8">
          <h2 className="text-gray-500 text-sm font-bold uppercase tracking-wide mb-2">اختر المعنى الصحيح</h2>
          <h1 className="text-4xl font-bold text-gray-800 my-8" dir="auto">{currentQ.question}</h1>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {currentQ.options.map((opt, idx) => {
            let btnClass = "p-4 rounded-xl border-2 text-lg font-medium transition-all text-right ";
            
            if (isAnswered) {
              if (opt === currentQ.correctAnswer) {
                btnClass += "bg-green-100 border-green-500 text-green-800";
              } else if (opt === selectedOption) {
                btnClass += "bg-red-100 border-red-500 text-red-800";
              } else {
                btnClass += "bg-white border-gray-200 text-gray-400 opacity-50";
              }
            } else {
              btnClass += "bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300 text-gray-700 cursor-pointer shadow-sm";
            }

            return (
              <button 
                key={idx} 
                onClick={() => handleOptionClick(opt)}
                className={btnClass}
                disabled={isAnswered}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {isAnswered && (
        <div className={`mt-6 p-4 rounded-xl flex justify-between items-center animate-fade-in ${feedback === 'correct' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          <div className="flex items-center gap-3 font-bold text-lg">
             {feedback === 'correct' ? (
               <>
                <div className="bg-green-500 text-white p-1 rounded-full"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
                <span>صحيح! أحسنت</span>
               </>
             ) : (
               <>
                <div className="bg-red-500 text-white p-1 rounded-full"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></div>
                <span>إجابة خاطئة. الصحيح: {currentQ.correctAnswer}</span>
               </>
             )}
          </div>
          <button 
            onClick={handleNext}
            className={`px-6 py-2 rounded-lg font-bold text-white shadow-md ${feedback === 'correct' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
          >
            متابعة
          </button>
        </div>
      )}
    </div>
  );
};

// Main App Component
const App = () => {
  const [view, setView] = useState<ViewState>('HOME');
  const [menuOpen, setMenuOpen] = useState(false);
  
  // Progress State
  const [userProgress, setUserProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('al_muallim_progress');
    return saved ? JSON.parse(saved) : { xp: 0, level: 1, completedLessons: [], stars: 0 };
  });

  useEffect(() => {
    localStorage.setItem('al_muallim_progress', JSON.stringify(userProgress));
  }, [userProgress]);

  // Selection State
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedSubCat, setSelectedSubCat] = useState<string | null>(null);
  const [activeLessonItems, setActiveLessonItems] = useState<LessonItem[]>([]);

  // Handlers
  const handleNavigate = (newView: ViewState, category?: Category) => {
    setView(newView);
    if (category) setSelectedCategory(category);
    setMenuOpen(false);
  };

  const handleLessonSelect = (subCat: string | null) => {
    if (!subCat) {
      // Go back to home from subcat selector
      setView('HOME');
      return;
    }

    setSelectedSubCat(subCat);
    
    let items = getItemsByCategory(selectedCategory!);
    if (subCat !== 'ALL') {
      items = items.filter(i => (i.subCategory || 'General') === subCat);
    }
    
    // Shuffle slightly so it's not always same order
    setActiveLessonItems(items.sort(() => 0.5 - Math.random()));
    setView('LESSON_VIEW');
  };

  const handleLessonFinish = () => {
    // Award XP
    const xpGain = 50;
    setUserProgress(prev => {
        const newXp = prev.xp + xpGain;
        const newLevel = Math.floor(newXp / 500) + 1;
        return {
            ...prev,
            xp: newXp,
            level: newLevel,
            stars: prev.stars + 1
        };
    });
    // Show completion screen? For now just go home
    alert(`أحسنت! لقد أكملت الدرس وحصلت على ${xpGain} نقطة!`);
    setView('HOME');
  };

  const handleQuizSetup = () => {
    // Gather all items for comprehensive quiz
    const all = [...vocabulary, ...phrases, ...grammar];
    // Pick 20 random
    const quizItems = all.sort(() => 0.5 - Math.random()).slice(0, 15);
    setActiveLessonItems(quizItems);
    setView('QUIZ_RUNNING');
  };

  const handleQuizComplete = (score: number, total: number) => {
    const percentage = score / total;
    const xpGain = score * 10;
    const starGain = percentage === 1 ? 1 : 0;

    setUserProgress(prev => {
        const newXp = prev.xp + xpGain;
        return {
            ...prev,
            xp: newXp,
            level: Math.floor(newXp / 500) + 1,
            stars: prev.stars + starGain
        };
    });

    let msg = `نتيجتك: ${score}/${total}\n`;
    if (percentage >= 0.8) msg += "ممتاز! 🎉";
    else if (percentage >= 0.5) msg += "جيد، استمر في المحاولة! 👍";
    else msg += "تحتاج للمزيد من الممارسة 💪";

    alert(msg);
    setView('HOME');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-10">
      <Header userProgress={userProgress} toggleMenu={() => setMenuOpen(true)} />
      <Sidebar isOpen={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={handleNavigate} />

      <main className="pt-6 container mx-auto">
        {view === 'HOME' && <HomeView onNavigate={handleNavigate} />}
        
        {view === 'LESSON_SELECT' && selectedCategory && (
          <LessonSelector 
            category={selectedCategory} 
            onSelect={handleLessonSelect} 
          />
        )}

        {view === 'LESSON_VIEW' && (
          <LessonViewer 
            items={activeLessonItems} 
            onFinish={handleLessonFinish} 
            onBack={() => setView('HOME')}
          />
        )}

        {view === 'QUIZ_SETUP' && (
            <div className="p-6 text-center">
                <h2 className="text-2xl font-bold mb-4">هل أنت جاهز للاختبار؟</h2>
                <p className="mb-8 text-gray-600">سنقوم باختبارك في 15 سؤالاً عشوائياً من جميع الدروس.</p>
                <button 
                    onClick={handleQuizSetup}
                    className="bg-amber-500 text-white text-xl font-bold px-12 py-4 rounded-full shadow-lg hover:bg-amber-600 transition-transform hover:scale-105"
                >
                    ابدأ الاختبار
                </button>
                <br />
                <button onClick={() => setView('HOME')} className="mt-6 text-gray-500 underline">عودة</button>
            </div>
        )}

        {view === 'QUIZ_RUNNING' && (
          <QuizEngine 
            items={activeLessonItems} 
            onComplete={handleQuizComplete} 
            onExit={() => setView('HOME')} 
          />
        )}
      </main>
    </div>
  );
};

export default App;
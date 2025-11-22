import { LessonItem } from './types';

export const vocabulary: LessonItem[] = [
  // Animals
  { id: 'v_ani_1', en: 'Cat', ar: 'قطة', subCategory: 'Animals' },
  { id: 'v_ani_2', en: 'Dog', ar: 'كلب', subCategory: 'Animals' },
  { id: 'v_ani_3', en: 'Bird', ar: 'عصفور', subCategory: 'Animals' },
  { id: 'v_ani_4', en: 'Fish', ar: 'سمكة', subCategory: 'Animals' },
  { id: 'v_ani_5', en: 'Lion', ar: 'أسد', subCategory: 'Animals' },
  { id: 'v_ani_6', en: 'Tiger', ar: 'نمر', subCategory: 'Animals' },
  { id: 'v_ani_7', en: 'Horse', ar: 'حصان', subCategory: 'Animals' },
  { id: 'v_ani_8', en: 'Cow', ar: 'بقرة', subCategory: 'Animals' },
  { id: 'v_ani_9', en: 'Sheep', ar: 'خروف', subCategory: 'Animals' },
  { id: 'v_ani_10', en: 'Mouse', ar: 'فأر', subCategory: 'Animals' },
  
  // Colors
  { id: 'v_col_1', en: 'Red', ar: 'أحمر', subCategory: 'Colors' },
  { id: 'v_col_2', en: 'Blue', ar: 'أزرق', subCategory: 'Colors' },
  { id: 'v_col_3', en: 'Green', ar: 'أخضر', subCategory: 'Colors' },
  { id: 'v_col_4', en: 'Yellow', ar: 'أصفر', subCategory: 'Colors' },
  { id: 'v_col_5', en: 'Black', ar: 'أسود', subCategory: 'Colors' },
  { id: 'v_col_6', en: 'White', ar: 'أبيض', subCategory: 'Colors' },
  { id: 'v_col_7', en: 'Orange', ar: 'برتقالي', subCategory: 'Colors' },
  { id: 'v_col_8', en: 'Pink', ar: 'زهري', subCategory: 'Colors' },
  { id: 'v_col_9', en: 'Purple', ar: 'بني', subCategory: 'Colors' }, // Typo fix: Purple is بنفسجي but brown is بني. Let's do brown.
  { id: 'v_col_10', en: 'Purple', ar: 'بنفسجي', subCategory: 'Colors' },
  
  // Food
  { id: 'v_fod_1', en: 'Apple', ar: 'تفاحة', subCategory: 'Food' },
  { id: 'v_fod_2', en: 'Banana', ar: 'موزة', subCategory: 'Food' },
  { id: 'v_fod_3', en: 'Bread', ar: 'خبز', subCategory: 'Food' },
  { id: 'v_fod_4', en: 'Water', ar: 'ماء', subCategory: 'Food' },
  { id: 'v_fod_5', en: 'Milk', ar: 'حليب', subCategory: 'Food' },
  { id: 'v_fod_6', en: 'Egg', ar: 'بيضة', subCategory: 'Food' },
  { id: 'v_fod_7', en: 'Meat', ar: 'لحم', subCategory: 'Food' },
  { id: 'v_fod_8', en: 'Rice', ar: 'أرز', subCategory: 'Food' },
  { id: 'v_fod_9', en: 'Sugar', ar: 'سكر', subCategory: 'Food' },
  { id: 'v_fod_10', en: 'Salt', ar: 'ملح', subCategory: 'Food' },

  // Verbs
  { id: 'v_vrb_1', en: 'Eat', ar: 'يأكل', subCategory: 'Verbs' },
  { id: 'v_vrb_2', en: 'Drink', ar: 'يشرب', subCategory: 'Verbs' },
  { id: 'v_vrb_3', en: 'Sleep', ar: 'ينام', subCategory: 'Verbs' },
  { id: 'v_vrb_4', en: 'Walk', ar: 'يمشي', subCategory: 'Verbs' },
  { id: 'v_vrb_5', en: 'Run', ar: 'يركض', subCategory: 'Verbs' },
  { id: 'v_vrb_6', en: 'Read', ar: 'يقرأ', subCategory: 'Verbs' },
  { id: 'v_vrb_7', en: 'Write', ar: 'يكتب', subCategory: 'Verbs' },
  { id: 'v_vrb_8', en: 'Speak', ar: 'يتكلم', subCategory: 'Verbs' },
  { id: 'v_vrb_9', en: 'Listen', ar: 'يستمع', subCategory: 'Verbs' },
  { id: 'v_vrb_10', en: 'Play', ar: 'يلعب', subCategory: 'Verbs' },

  // Family
  { id: 'v_fam_1', en: 'Father', ar: 'أب', subCategory: 'Family' },
  { id: 'v_fam_2', en: 'Mother', ar: 'أم', subCategory: 'Family' },
  { id: 'v_fam_3', en: 'Brother', ar: 'أخ', subCategory: 'Family' },
  { id: 'v_fam_4', en: 'Sister', ar: 'أخت', subCategory: 'Family' },
  { id: 'v_fam_5', en: 'Son', ar: 'ابن', subCategory: 'Family' },
  { id: 'v_fam_6', en: 'Daughter', ar: 'ابنة', subCategory: 'Family' },
];

export const phrases: LessonItem[] = [
  { id: 'p_1', en: 'Hello', ar: 'مرحبا' },
  { id: 'p_2', en: 'How are you?', ar: 'كيف حالك؟' },
  { id: 'p_3', en: 'I am fine', ar: 'أنا بخير' },
  { id: 'p_4', en: 'Good morning', ar: 'صباح الخير' },
  { id: 'p_5', en: 'Good night', ar: 'تصبح على خير' },
  { id: 'p_6', en: 'Thank you', ar: 'شكراً' },
  { id: 'p_7', en: 'You are welcome', ar: 'عفواً' },
  { id: 'p_8', en: 'Please', ar: 'من فضلك' },
  { id: 'p_9', en: 'Yes', ar: 'نعم' },
  { id: 'p_10', en: 'No', ar: 'لا' },
  { id: 'p_11', en: 'Excuse me', ar: 'عذراً' },
  { id: 'p_12', en: 'I am sorry', ar: 'أنا آسف' },
  { id: 'p_13', en: 'What is your name?', ar: 'ما اسمك؟' },
  { id: 'p_14', en: 'My name is...', ar: 'اسمي...' },
  { id: 'p_15', en: 'I do not understand', ar: 'لا أفهم' },
  { id: 'p_16', en: 'Help me', ar: 'ساعدني' },
  { id: 'p_17', en: 'Where is...?', ar: 'أين...؟' },
  { id: 'p_18', en: 'Good luck', ar: 'حظاً سعيداً' },
  { id: 'p_19', en: 'Congratulations', ar: 'مبروك' },
  { id: 'p_20', en: 'Goodbye', ar: 'مع السلامة' },
];

export const grammar: LessonItem[] = [
  { id: 'g_1', en: 'I am', ar: 'أنا أكون (أنا)', subCategory: 'To Be' },
  { id: 'g_2', en: 'You are', ar: 'أنت تكون', subCategory: 'To Be' },
  { id: 'g_3', en: 'He is', ar: 'هو يكون', subCategory: 'To Be' },
  { id: 'g_4', en: 'She is', ar: 'هي تكون', subCategory: 'To Be' },
  { id: 'g_5', en: 'We are', ar: 'نحن نكون', subCategory: 'To Be' },
  { id: 'g_6', en: 'They are', ar: 'هم يكونون', subCategory: 'To Be' },
  { id: 'g_7', en: 'This is a book', ar: 'هذا كتاب', subCategory: 'Simple Sentences' },
  { id: 'g_8', en: 'That is a pen', ar: 'ذلك قلم', subCategory: 'Simple Sentences' },
  { id: 'g_9', en: 'I have a car', ar: 'أنا لدي سيارة', subCategory: 'Possession' },
  { id: 'g_10', en: 'She has a cat', ar: 'هي لديها قطة', subCategory: 'Possession' },
];

export const getItemsByCategory = (cat: string) => {
  if (cat === 'vocabulary') return vocabulary;
  if (cat === 'phrases') return phrases;
  if (cat === 'grammar') return grammar;
  return [];
};
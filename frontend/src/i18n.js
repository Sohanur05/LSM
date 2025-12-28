
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Resources for translations
// Ideally, these would be in separate JSON files (e.g., public/locales/en/translation.json)
// keeping them here for simplicity as requested plan.
const resources = {
  en: {
    translation: {
      "welcome_message": "WELCOME TO",
      "slogan": "Master New Skills",
      "slogan_highlight": "Advance Your Career",
      "hero_description": "Access world-class courses from expert instructors. Whether you're starting a new career or advancing in your current field, {{appName}} is your gateway to success.",
      "explore_courses": "Explore Courses",
      "become_instructor": "Become an Instructor",
      "dashboard": "Dashboard",
      "all_courses": "All Courses",
      "create_course": "Create Course",
      "manage_users": "Manage Users",
      "lms_platform": "LMS PLATFORM",
      "login": "Login",
      "search_placeholder": "Search courses, students...",
      "available_courses": "Available Courses",
      "view_details": "View Details",
      "level": "Level",
      "instructor": "Instructor",
      "student": "Student",
      "admin": "Admin",
      "logout": "Logout",
      "project_name": "ShikhoBangladesh", // English Name
      "expand_knowledge_description": "Expand your knowledge with our expert-led courses",
      "create_new_course": "Create New Course",
      "no_courses_found_criteria": "No courses found matching your criteria.",
      "all_levels": "All Levels"
    }
  },
  bn: {
    translation: {
      "welcome_message": "স্বাগতম",
      "slogan": "নতুন দক্ষতা শিখুন",
      "slogan_highlight": "আপনার ক্যারিয়ার গড়ুন",
      "hero_description": "বিশেষজ্ঞ প্রশিক্ষকদের কাছ থেকে বিশ্বমানের কোর্স অ্যাক্সেস করুন। আপনি নতুন ক্যারিয়ার শুরু করছেন বা বর্তমান ক্ষেত্রে উন্নতি করছেন, {{appName}} আপনার সাফল্যের চাবিকাঠি।",
      "explore_courses": "কোর্সগুলো দেখুন",
      "become_instructor": "প্রশিক্ষক হোন",
      "dashboard": "ড্যাশবোর্ড",
      "all_courses": "সব কোর্স",
      "create_course": "কোর্স তৈরি করুন",
      "manage_users": "ব্যবহারকারী ব্যবস্থাপনা",
      "lms_platform": "এলএমএস প্ল্যাটফর্ম",
      "login": "লগইন",
      "search_placeholder": "কোর্স, ছাত্র খুঁজুন...",
      "available_courses": "উপলব্ধ কোর্সসমূহ",
      "view_details": "বিস্তারিত দেখুন",
      "level": "লেভেল",
      "instructor": "প্রশিক্ষক",
      "student": "ছাত্র",
      "admin": "অ্যাডমিন",
      "logout": "লগআউট",
      "project_name": "শিখোবাংলাদেশ", // Bangla Name
      "expand_knowledge_description": "আমাদের বিশেষজ্ঞ-চালিত কোর্সের মাধ্যমে আপনার জ্ঞান প্রসারিত করুন",
      "create_new_course": "নতুন কোর্স তৈরি করুন",
      "no_courses_found_criteria": "আপনার মানদণ্ডের সাথে মেলা কোনো কোর্স পাওয়া যায়নি।",
      "all_levels": "সব লেভেল"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    lng: "bn", // Default language (forcing Bangla as requested)
    fallbackLng: "en", 
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;

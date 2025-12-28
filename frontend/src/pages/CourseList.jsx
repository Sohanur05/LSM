
import { useState, useEffect, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../api';
import AuthContext from '../context/AuthContext';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import { Clock, Tag, User, ArrowRight, PlusCircle, BookOpen, Search } from 'lucide-react';

const CourseList = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const { t } = useTranslation();
    const { user } = useContext(AuthContext);

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const response = await api.get('lms/courses/');
            setCourses(response.data);
        } catch (error) {
            console.error("Failed to fetch courses", error);
            setError("Failed to load courses. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    const filteredCourses = courses.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.instructor_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.category_detail?.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <PageTransition>
            <div className="container mx-auto p-6 animate-fade-in-up">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 pt-24">
                    <div>
                        <h1 className="text-3xl font-extrabold text-primary tracking-tight flex items-center gap-3">
                            <BookOpen className="text-accent-warm" /> {t('available_courses')}
                        </h1>
                        <p className="text-gray-500 mt-2 text-lg">{t('expand_knowledge_description')}</p>
                    </div>

                    {(user?.role === 'instructor' || user?.role === 'admin') && (
                        <Link
                            to="/courses/new"
                            className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-accent-warm transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2 transform hover:-translate-y-1"
                        >
                            <PlusCircle size={20} /> {t('create_new_course')}
                        </Link>
                    )}
                </div>

                <div className="relative max-w-lg mx-auto mb-10 group">
                    <input
                        type="text"
                        placeholder={t('search_placeholder')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/40 border border-white/50 rounded-2xl py-4 pl-12 pr-4 text-primary-dark placeholder-primary/50 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white/60 transition-all shadow-inner backdrop-blur-sm"
                    />
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary/50 group-focus-within:text-secondary transition-colors" size={20} />
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
                    </div>
                ) : error ? (
                    <div className="text-center py-20 glass-panel rounded-3xl">
                        <p className="text-xl text-red-500 font-medium">{error}</p>
                    </div>
                ) : filteredCourses.length === 0 ? (
                    <div className="text-center py-20 bg-white/30 backdrop-blur-md rounded-3xl border border-white/40">
                        <BookOpen size={64} className="mx-auto text-primary/30 mb-4" />
                        <p className="text-xl text-primary/60 font-medium">{t('no_courses_found_criteria')}</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredCourses.map(course => (
                            <Link to={`/courses/${course.id}`} key={course.id} className="group h-full">
                                <motion.div
                                    whileHover={{ y: -8 }}
                                    className="bg-white/40 backdrop-blur-md rounded-2xl overflow-hidden border border-white/50 shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col"
                                >
                                    <div className="h-48 overflow-hidden relative">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opactiy-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        {course.thumbnail ? (
                                            <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                                                <BookOpen size={48} className="text-primary/40" />
                                            </div>
                                        )}
                                        <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                                            {t('level')}: {course.level || t('all_levels')}
                                        </div>
                                    </div>
                                    <div className="p-6 flex-1 flex flex-col">
                                        <div className="flex justify-between items-start mb-2">
                                            <h2 className="text-xl font-bold text-primary-dark group-hover:text-primary transition-colors line-clamp-2">{course.title}</h2>
                                            <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-lg border border-green-200">
                                                ${course.price}
                                            </span>
                                        </div>

                                        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{course.description}</p>

                                        <div className="mt-auto space-y-3">
                                            <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
                                                <div className="flex items-center gap-1">
                                                    <User size={14} className="text-secondary" />
                                                    <span>{course.instructor_detail?.username}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Clock size={14} className="text-accent-warm" />
                                                    <span>{course.duration || 'Flexible'}</span>
                                                </div>
                                            </div>

                                            <div className="block w-full text-center bg-white/50 text-primary font-bold py-3 rounded-xl hover:bg-primary hover:text-white transition-all duration-300 border border-white/60 hover:border-transparent group-hover:shadow-lg flex items-center justify-center gap-2 backdrop-blur-sm">
                                                {t('view_details')} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </PageTransition>
    );

};

export default CourseList;

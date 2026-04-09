import React, { useState, useCallback } from 'react';
import {
  Home,
  Info,
  FileText,
  ChevronRight,
  ChevronLeft,
  Check,
  Upload,
  AlertCircle,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  Download,
  LogOut,
  BarChart3,
  Menu,
  X,
  Eye,
  Mail,
  Phone,
  Building,
  Star,
  Target,
  Heart,
  Award,
  Shield,
  Zap,
  Globe,
  Lock,
  User,
  GraduationCap,
  Briefcase,
  ExternalLink,
  MessageSquare,
  BookOpen,
  MapPin
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';

// Types
interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
}

interface AcademicDetails {
  school: string;
  course: string;
  yearOfStudy: string;
}

interface InternshipDetails {
  type: 'onsite' | 'remote' | '';
  startDate: string;
  endDate: string;
  document: File | null;
  documentName: string;
}

interface ComplaintNotes {
  category: string;
  details: string;
}

interface ApplicationData {
  personalInfo: PersonalInfo;
  academicDetails: AcademicDetails;
  internshipDetails: InternshipDetails;
  complaintNotes: ComplaintNotes;
}

interface Applicant extends PersonalInfo, AcademicDetails {
  id: string;
  internshipType: string;
  startDate: string;
  endDate: string;
  documentName: string;
  complaintCategory: string;
  complaintDetails: string;
  status: 'pending' | 'accepted' | 'denied';
  submittedAt: string;
}

interface FormErrors {
  [key: string]: string;
}

// Mock Data
const mockApplicants: Applicant[] = [
];

const ghanaianSchools = [
  'University of Ghana',
  'Kwame Nkrumah University of Science and Technology (KNUST)',
  'University of Cape Coast',
  'University of Education, Winneba',
  'University for Development Studies',
  'University of Professional Studies, Accra (UPSA)',
  'Ghana Communication Technology University',
  'Accra Technical University',
  'Kumasi Technical University',
  'Cape Coast Technical University',
  'Ho Technical University',
  'Sunyani Technical University',
  'Other'
];

const complaintCategories = [
  { value: '', label: 'None (Optional)' },
  { value: 'delay', label: 'Delay in Process' },
  { value: 'documentation', label: 'Documentation Issue' },
  { value: 'eligibility', label: 'Eligibility Question' },
  { value: 'technical', label: 'Technical Support' },
  { value: 'other', label: 'Other' }
];

// Color palette for charts (unused in this component but kept for reference)
// const COLORS = ['#8B5CF6', '#10B981', '#EF4444', '#F59E0B', '#6366F1'];

// Navigation Component
const Navigation: React.FC<{
  currentPage: string;
  setCurrentPage: (page: string) => void;
  isAdmin: boolean;
  onLogout?: () => void;
}> = ({ currentPage, setCurrentPage, isAdmin, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
          <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Star className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-800">G.D.C.L</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-1">
          {!isAdmin ? (
            <>
              <button
                onClick={() => setCurrentPage('home')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPage === 'home'
                    ? 'bg-violet-100 text-violet-700'
                    : 'text-gray-600 hover:bg-violet-50 hover:text-violet-600'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <Home className="w-4 h-4" />
                  <span>Home</span>
                </span>
              </button>
              <button
                onClick={() => setCurrentPage('about')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPage === 'about'
                    ? 'bg-violet-100 text-violet-700'
                    : 'text-gray-600 hover:bg-violet-50 hover:text-violet-600'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <Info className="w-4 h-4" />
                  <span>About</span>
                </span>
              </button>
              <button
                onClick={() => setCurrentPage('apply')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPage === 'apply'
                    ? 'bg-violet-600 text-white'
                    : 'bg-violet-500 text-white hover:bg-violet-600'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <FileText className="w-4 h-4" />
                  <span>Apply Now</span>
                </span>
              </button>
              <button
                onClick={() => setCurrentPage('admin-login')}
                className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-all duration-200"
              >
                <span className="flex items-center space-x-2">
                  <Lock className="w-4 h-4" />
                  <span>Admin</span>
                </span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setCurrentPage('admin-dashboard')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPage === 'admin-dashboard'
                    ? 'bg-violet-100 text-violet-700'
                    : 'text-gray-600 hover:bg-violet-50 hover:text-violet-600'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4" />
                  <span>Dashboard</span>
                </span>
              </button>
              <button
                onClick={onLogout}
                className="px-4 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-all duration-200"
              >
                <span className="flex items-center space-x-2">
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </span>
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden py-4 space-y-2 border-t">
          {!isAdmin ? (
            <>
              <button
                onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-violet-50"
              >
                <span className="flex items-center space-x-2">
                  <Home className="w-4 h-4" />
                  <span>Home</span>
                </span>
              </button>
              <button
                onClick={() => { setCurrentPage('about'); setMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-violet-50"
              >
                <span className="flex items-center space-x-2">
                  <Info className="w-4 h-4" />
                  <span>About</span>
                </span>
              </button>
              <button
                onClick={() => { setCurrentPage('apply'); setMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium bg-violet-500 text-white"
              >
                <span className="flex items-center space-x-2">
                  <FileText className="w-4 h-4" />
                  <span>Apply Now</span>
                </span>
              </button>
              <button
                onClick={() => { setCurrentPage('admin-login'); setMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <span className="flex items-center space-x-2">
                  <Lock className="w-4 h-4" />
                  <span>Admin Login</span>
                </span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => { setCurrentPage('admin-dashboard'); setMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-violet-50"
              >
                <span className="flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4" />
                  <span>Dashboard</span>
                </span>
              </button>
              <button
                onClick={() => { onLogout?.(); setMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <span className="flex items-center space-x-2">
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </span>
              </button>
            </>
          )}
        </div>
      )}
    </div>
    </nav>
  );
};

// Home Page Component
const HomePage: React.FC<{ setCurrentPage: (page: string) => void }> = ({ setCurrentPage }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50 to-white">
      {/* ═══════════════════════════════════════════════
          INTERN REDIRECT BANNER
      ═══════════════════════════════════════════════ */}
      <section className="redirect-banner">
        <h2>Are you a <strong>National Service Personnel</strong>?</h2>
        <p>
          The Interns portal is for students wanting to intern at Ghana Digital Centres Limited only.
          If you are a graduate looking for the Ghana Digital Centres Limited NSS portal,
          you can click below.
        </p>

        {/*
          TODO: Replace the # below with your co-intern's actual NSS portal URL when ready.
          Add target="_blank" to open in a new tab, or remove it to open in the same window.
        */}
        <a href="https://www.gdcl-nss-portal.web.app" className="btn-intern" id="nss-portal-btn">
          <ExternalLink className="w-4 h-4" /> Go to NSS Portal
        </a>
      </section>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 opacity-95"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-violet-300 opacity-10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-white bg-opacity-20 rounded-full text-white text-sm font-medium mb-6 backdrop-blur-sm">
              <Star className="w-4 h-4 mr-2" />
              2024 Internship Program Open
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              Ghana Digital
              <span className="block text-violet-200">Communications</span>
              <span className="block">Limited</span>
            </h1>
            <p className="text-lg md:text-xl text-violet-100 max-w-3xl mx-auto mb-10 leading-relaxed">
              Kickstart your career in IT and Digital Innovation with our comprehensive internship program designed for Ghanaian students.
              Gain hands-on experience, mentorship from industry experts, and a pathway to professional excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setCurrentPage('apply')}
                className="px-8 py-4 bg-white text-violet-600 font-semibold rounded-xl shadow-xl hover:bg-violet-50 transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <FileText className="w-5 h-5" />
                <span>Apply for Internship</span>
              </button>
              <button
                onClick={() => setCurrentPage('about')}
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-violet-600 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <Info className="w-5 h-5" />
                <span>Learn More</span>
              </button>
            </div>
          </div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: '500+', label: 'Interns Trained' },
              { icon: Building, value: '50+', label: 'Partner Companies' },
              { icon: Award, value: '95%', label: 'Placement Rate' },
              { icon: Globe, value: '16', label: 'Regions Covered' }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-violet-100 rounded-xl mb-4 group-hover:bg-violet-200 transition-colors duration-200">
                  <stat.icon className="w-7 h-7 text-violet-600" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-gray-800">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Programs</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our specialized internship tracks designed to equip you with in-demand skills.
          </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: 'Software Development',
                description: 'Learn full-stack development with modern technologies like React, Node.js, and cloud services.',
                color: 'from-blue-500 to-cyan-500'
              },
              {
                icon: Shield,
                title: 'Cybersecurity',
                description: 'Gain hands-on experience in network security, ethical hacking, and threat analysis.',
                color: 'from-red-500 to-orange-500'
              },
              {
                icon: BarChart3,
                title: 'Data Science & Analytics',
                description: 'Master data analysis, machine learning, and visualization with industry-standard tools.',
                color: 'from-green-500 to-emerald-500'
              },
              {
                icon: Globe,
                title: 'Digital Marketing',
                description: 'Develop skills in SEO, social media marketing, content strategy, and digital branding.',
                color: 'from-purple-500 to-pink-500'
              },
              {
                icon: Users,
                title: 'Product Management',
                description: 'Learn the end-to-end product lifecycle from ideation to launch and optimization.',
                color: 'from-amber-500 to-yellow-500'
              },
              {
                icon: BookOpen,
                title: 'UI/UX Design',
                description: 'Create beautiful, user-centered designs using Figma and industry best practices.',
                color: 'from-violet-500 to-purple-500'
              }
            ].map((program, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-violet-200 transition-all duration-300 group cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${program.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <program.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{program.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-violet-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-violet-100 mb-8 max-w-2xl mx-auto">
            Applications are reviewed on a rolling basis. Apply now and take the first step towards an exciting career in technology.
          </p>
          <button
            onClick={() => setCurrentPage('apply')}
            className="px-8 py-4 bg-white text-violet-600 font-semibold rounded-xl shadow-xl hover:bg-violet-50 transform hover:scale-105 transition-all duration-200"
          >
            Apply for Internship
          </button>
        </div>
      </section>
    </div>
  );
};

// About Page Component
const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-600 to-purple-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About G.D.C.L</h1>
            <p className="text-lg text-violet-100 max-w-3xl mx-auto">
              Empowering Ghana's next generation of digital innovators and technology leaders.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-violet-100 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-violet-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide Ghanaian students with transformative internship opportunities that bridge the gap
                between academic learning and professional practice in the digital communications and technology sector.
                We are committed to nurturing talent, fostering innovation, and building a skilled workforce
                that drives Ghana's digital economy forward.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Star className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become Ghana's leading catalyst for digital talent development, creating a future
                where every Ghanaian student has access to world-class internship experiences
                that empower them to thrive in the global technology landscape.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Our Core Values</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Heart, title: 'Excellence', description: 'We strive for excellence in everything we do.' },
                { icon: Users, title: 'Inclusivity', description: 'We believe in equal opportunities for all.' },
                { icon: Shield, title: 'Integrity', description: 'Transparency and honesty guide our actions.' },
                { icon: Zap, title: 'Innovation', description: 'We embrace change and creative solutions.' }
              ].map((value, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-violet-200 transition-all duration-300 text-center group"
                >
                  <div className="w-16 h-16 bg-violet-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-violet-100 group-hover:scale-110 transition-all duration-300">
                    <value.icon className="w-8 h-8 text-violet-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-500">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Programs & Impact */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Our Programs & Impact</h2>
            
            <div className="space-y-4">
              {[
                {
                  icon: GraduationCap,
                  title: 'Internship Matching',
                  description: 'We partner with leading companies across Ghana to match students with meaningful internship positions in their field of study.',
                  stats: '500+ students placed annually'
                },
                {
                  icon: BookOpen,
                  title: 'Mentorship Program',
                  description: 'Each intern is paired with an experienced industry mentor who provides guidance, support, and professional development throughout the program.',
                  stats: '100+ active mentors'
                },
                {
                  icon: Briefcase,
                  title: 'Skills Training',
                  description: 'Comprehensive workshops and training sessions covering technical skills, soft skills, and industry certifications.',
                  stats: '50+ workshops per year'
                },
                {
                  icon: Award,
                  title: 'Career Support',
                  description: 'Continued career guidance, job placement assistance, and alumni networking opportunities after the internship ends.',
                  stats: '95% employment rate'
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 flex items-start space-x-4 group"
                >
                  <div className="w-14 h-14 bg-violet-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-violet-200 transition-colors duration-200">
                    <item.icon className="w-7 h-7 text-violet-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                      <span className="inline-flex items-center px-3 py-1 bg-violet-100 text-violet-700 text-sm font-medium rounded-full">
                        {item.stats}
                      </span>
                    </div>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-3xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Get In Touch</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Have questions about our programs? We'd love to hear from you.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {[
                { icon: Mail, label: 'Email', value: 'info@gdcl.gov.gh' },
                { icon: Phone, label: 'Phone', value: '+233 30 123 4567' },
                { icon: MapPin, label: 'Location', value: 'Accra, Ghana' }
              ].map((contact, index) => (
                <div key={index} className="text-center bg-white rounded-2xl p-6 shadow-sm">
                  <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <contact.icon className="w-6 h-6 text-violet-600" />
                  </div>
                  <p className="text-sm text-gray-500 mb-1">{contact.label}</p>
                  <p className="font-medium text-gray-800">{contact.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Multi-step Form Component
const ApplicationForm: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<ApplicationData>({
    personalInfo: { fullName: '', email: '', phone: '' },
    academicDetails: { school: '', course: '', yearOfStudy: '' },
    internshipDetails: { type: '', startDate: '', endDate: '', document: null, documentName: '' },
    complaintNotes: { category: '', details: '' }
  });

  const totalSteps = 4;

  const validateStep = (step: number): boolean => {
    const newErrors: FormErrors = {};

    if (step === 1) {
      if (!formData.personalInfo.fullName.trim()) {
        newErrors.fullName = 'Full name is required';
      }
      if (!formData.personalInfo.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.personalInfo.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
      if (!formData.personalInfo.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      } else if (!/^[\+]?[0-9\s\-]{9,}$/.test(formData.personalInfo.phone)) {
        newErrors.phone = 'Please enter a valid phone number';
      }
    }

    if (step === 2) {
      if (!formData.academicDetails.school) {
        newErrors.school = 'Please select your school';
      }
      if (!formData.academicDetails.course.trim()) {
        newErrors.course = 'Course is required';
      }
      if (!formData.academicDetails.yearOfStudy) {
        newErrors.yearOfStudy = 'Please select your year of study';
      }
    }

    if (step === 3) {
      if (!formData.internshipDetails.type) {
        newErrors.type = 'Please select internship type';
      }
      if (!formData.internshipDetails.startDate) {
        newErrors.startDate = 'Start date is required';
      }
      if (!formData.internshipDetails.endDate) {
        newErrors.endDate = 'End date is required';
      } else if (formData.internshipDetails.startDate && formData.internshipDetails.endDate) {
        const startDate = new Date(formData.internshipDetails.startDate);
        const endDate = new Date(formData.internshipDetails.endDate);
        if (endDate <= startDate) {
          newErrors.endDate = 'End date must be after start date';
        }
      }
      // Document is optional per the requirements? Let's make it required as per "Upload Document"
      // Actually, let's check - the requirements say "Upload Document (PDF)" - let's make it optional
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    // Validate all steps before submission
    let allStepsValid = true;
    for (let step = 1; step <= totalSteps; step++) {
      if (!validateStep(step)) {
        allStepsValid = false;
        setCurrentStep(step); // Go to the first invalid step
        break;
      }
    }

    if (allStepsValid) {
      setIsSubmitting(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsSubmitting(false);
      onComplete();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setErrors(prev => ({ ...prev, document: 'Only PDF files are allowed' }));
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, document: 'File size must be less than 5MB' }));
        return;
      }
      setFormData(prev => ({
        ...prev,
        internshipDetails: {
          ...prev.internshipDetails,
          document: file,
          documentName: file.name
        }
      }));
      setErrors(prev => {
        const { document, ...rest } = prev;
        return rest;
      });
    }
  };

  const progress = ((currentStep - 1) / (totalSteps - 1)) * 100;

  const stepTitles = ['Personal Info', 'Academic Details', 'Internship Details', 'Complaint/Notes'];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-violet-600 mb-6 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </button>

        {/* Header */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Internship Application</h1>
          <p className="text-gray-500">Please complete all required fields to submit your application.</p>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between mb-2">
              {stepTitles.map((title, index) => (
                <div
                  key={index}
                  className={`hidden sm:flex flex-col items-center ${
                    index + 1 <= currentStep ? 'text-violet-600' : 'text-gray-400'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-200 ${
                      index + 1 < currentStep
                        ? 'bg-violet-600 text-white'
                        : index + 1 === currentStep
                        ? 'bg-violet-600 text-white ring-4 ring-violet-100'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {index + 1 < currentStep ? <Check className="w-4 h-4" /> : index + 1}
                  </div>
                  <span className="text-xs mt-1 font-medium">{title}</span>
                </div>
              ))}
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="text-sm text-gray-500 mt-2 text-center sm:hidden">
              Step {currentStep} of {totalSteps}: {stepTitles[currentStep - 1]}
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
                  <User className="w-5 h-5 text-violet-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">Personal Information</h2>
                  <p className="text-sm text-gray-500">Please provide your basic details</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.personalInfo.fullName}
                  onChange={e =>
                    setFormData(prev => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, fullName: e.target.value }
                    }))
                  }
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.fullName ? 'border-red-300 bg-red-50' : 'border-gray-200'
                  } focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all`}
                  placeholder="John Mensah"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.personalInfo.email}
                    onChange={e =>
                      setFormData(prev => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, email: e.target.value }
                      }))
                    }
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    } focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all`}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.personalInfo.phone}
                    onChange={e =>
                      setFormData(prev => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, phone: e.target.value }
                      }))
                    }
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    } focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all`}
                    placeholder="+233 XX XXX XXXX"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Academic Details */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-violet-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">Academic Details</h2>
                  <p className="text-sm text-gray-500">Tell us about your educational background</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  School/University <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.academicDetails.school}
                  onChange={e =>
                    setFormData(prev => ({
                      ...prev,
                      academicDetails: { ...prev.academicDetails, school: e.target.value }
                    }))
                  }
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.school ? 'border-red-300 bg-red-50' : 'border-gray-200'
                  } focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all`}
                >
                  <option value="">Select your school</option>
                  {ghanaianSchools.map(school => (
                    <option key={school} value={school}>
                      {school}
                    </option>
                  ))}
                </select>
                {errors.school && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.school}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course/Program <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.academicDetails.course}
                  onChange={e =>
                    setFormData(prev => ({
                      ...prev,
                      academicDetails: { ...prev.academicDetails, course: e.target.value }
                    }))
                  }
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.course ? 'border-red-300 bg-red-50' : 'border-gray-200'
                  } focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all`}
                  placeholder="e.g., Computer Science, Information Technology"
                />
                {errors.course && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.course}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Year of Study <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.academicDetails.yearOfStudy}
                  onChange={e =>
                    setFormData(prev => ({
                      ...prev,
                      academicDetails: { ...prev.academicDetails, yearOfStudy: e.target.value }
                    }))
                  }
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.yearOfStudy ? 'border-red-300 bg-red-50' : 'border-gray-200'
                  } focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all`}
                >
                  <option value="">Select year</option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                  <option value="5">5th Year+</option>
                </select>
                {errors.yearOfStudy && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.yearOfStudy}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Internship Details */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-violet-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">Internship Details</h2>
                  <p className="text-sm text-gray-500">Specify your internship preferences</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Internship Type <span className="text-red-500">*</span>
                </label>
                <div className="grid sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      setFormData(prev => ({
                        ...prev,
                        internshipDetails: { ...prev.internshipDetails, type: 'onsite' }
                      }))
                    }
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      formData.internshipDetails.type === 'onsite'
                        ? 'border-violet-500 bg-violet-50'
                        : 'border-gray-200 hover:border-violet-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Building className={`w-6 h-6 ${
                        formData.internshipDetails.type === 'onsite' ? 'text-violet-600' : 'text-gray-400'
                      }`} />
                      <div className="text-left">
                        <div className={`font-medium ${
                          formData.internshipDetails.type === 'onsite' ? 'text-violet-700' : 'text-gray-700'
                        }`}>
                          On-site
                        </div>
                        <div className="text-sm text-gray-500">Work from our office</div>
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData(prev => ({
                        ...prev,
                        internshipDetails: { ...prev.internshipDetails, type: 'remote' }
                      }))
                    }
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      formData.internshipDetails.type === 'remote'
                        ? 'border-violet-500 bg-violet-50'
                        : 'border-gray-200 hover:border-violet-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Globe className={`w-6 h-6 ${
                        formData.internshipDetails.type === 'remote' ? 'text-violet-600' : 'text-gray-400'
                      }`} />
                      <div className="text-left">
                        <div className={`font-medium ${
                          formData.internshipDetails.type === 'remote' ? 'text-violet-700' : 'text-gray-700'
                        }`}>
                          Remote
                        </div>
                        <div className="text-sm text-gray-500">Work from anywhere</div>
                      </div>
                    </div>
                  </button>
                </div>
                {errors.type && (
                  <p className="text-red-500 text-sm mt-2 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.type}
                  </p>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.internshipDetails.startDate}
                    onChange={e =>
                      setFormData(prev => ({
                        ...prev,
                        internshipDetails: { ...prev.internshipDetails, startDate: e.target.value }
                      }))
                    }
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.startDate ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    } focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all`}
                  />
                  {errors.startDate && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.startDate}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.internshipDetails.endDate}
                    onChange={e =>
                      setFormData(prev => ({
                        ...prev,
                        internshipDetails: { ...prev.internshipDetails, endDate: e.target.value }
                      }))
                    }
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.endDate ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    } focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all`}
                  />
                  {errors.endDate && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.endDate}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Document (CV/Resume) <span className="text-gray-400">(PDF only, max 5MB)</span>
                </label>
                <div
                  className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 hover:border-violet-400 hover:bg-violet-50 ${
                    errors.document ? 'border-red-300 bg-red-50' : 'border-gray-200'
                  }`}
                >
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    {formData.internshipDetails.document ? (
                      <>
                        <Check className="w-10 h-10 text-green-500 mx-auto mb-2" />
                        <p className="text-sm font-medium text-gray-700">
                          {formData.internshipDetails.documentName}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">Click to change file</p>
                      </>
                    ) : (
                      <>
                        <Upload className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm font-medium text-gray-700">
                          Click to upload your document
                        </p>
                        <p className="text-xs text-gray-500 mt-1">PDF only, maximum 5MB</p>
                      </>
                    )}
                  </label>
                </div>
                {errors.document && (
                  <p className="text-red-500 text-sm mt-2 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.document}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Complaint or Notes */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-violet-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">Complaint or Notes</h2>
                  <p className="text-sm text-gray-500">Optional - Add any additional information</p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
                <p className="text-sm text-blue-700">
                  <strong>Note:</strong> This section is optional. You may skip this step if you have no complaints or additional notes to add.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Complaint Category (Optional)
                </label>
                <select
                  value={formData.complaintNotes.category}
                  onChange={e =>
                    setFormData(prev => ({
                      ...prev,
                      complaintNotes: { ...prev.complaintNotes, category: e.target.value }
                    }))
                  }
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                >
                  {complaintCategories.map(cat => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Details (Optional)
                </label>
                <textarea
                  value={formData.complaintNotes.details}
                  onChange={e =>
                    setFormData(prev => ({
                      ...prev,
                      complaintNotes: { ...prev.complaintNotes, details: e.target.value }
                    }))
                  }
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all resize-none"
                  placeholder="Please provide any additional information, questions, or concerns you may have..."
                />
              </div>

              {/* Review Section */}
              <div className="border-t pt-6 mt-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Application Summary</h3>
                <div className="bg-gray-50 rounded-xl p-4 space-y-3 text-sm">
                  <div className="grid sm:grid-cols-2 gap-2">
                    <div>
                      <span className="text-gray-500">Name:</span>{' '}
                      <span className="font-medium text-gray-800">
                        {formData.personalInfo.fullName || 'Not provided'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Email:</span>{' '}
                      <span className="font-medium text-gray-800">
                        {formData.personalInfo.email || 'Not provided'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">School:</span>{' '}
                      <span className="font-medium text-gray-800">
                        {formData.academicDetails.school || 'Not provided'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Course:</span>{' '}
                      <span className="font-medium text-gray-800">
                        {formData.academicDetails.course || 'Not provided'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Type:</span>{' '}
                      <span className="font-medium text-gray-800 capitalize">
                        {formData.internshipDetails.type || 'Not selected'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Duration:</span>{' '}
                      <span className="font-medium text-gray-800">
                        {formData.internshipDetails.startDate && formData.internshipDetails.endDate
                          ? `${formData.internshipDetails.startDate} to ${formData.internshipDetails.endDate}`
                          : 'Not provided'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t">
            <button
              onClick={currentStep === 1 ? onBack : handlePrev}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                currentStep === 1
                  ? 'text-gray-500 hover:text-gray-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              } flex items-center space-x-2`}
            >
              <ChevronLeft className="w-5 h-5" />
              <span>{currentStep === 1 ? 'Cancel' : 'Previous'}</span>
            </button>

            {currentStep < totalSteps ? (
              <button
                onClick={handleNext}
                className="px-6 py-3 bg-violet-600 text-white font-medium rounded-xl hover:bg-violet-700 transition-all duration-200 flex items-center space-x-2"
              >
                <span>Next</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-8 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-medium rounded-xl hover:from-violet-700 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Submit Application</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Success Page Component
const SuccessPage: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50 to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            Application Submitted Successfully!
          </h1>
          <p className="text-gray-600 mb-6">
            Your application has been submitted successfully.
          </p>
          <div className="bg-violet-50 rounded-xl p-4 mb-6 text-sm text-left">
            <p className="text-violet-800">
              <strong>What happens next?</strong>
            </p>
            <ul className="mt-2 space-y-1 text-violet-700">
              <li>• You will receive a confirmation email shortly</li>
              <li>• Our team will review your application</li>
              <li>• You'll be notified via email about the status</li>
              <li>• If shortlisted, we'll schedule an interview</li>
            </ul>
          </div>
          <button
            onClick={onGoHome}
            className="w-full px-6 py-3 bg-violet-600 text-white font-medium rounded-xl hover:bg-violet-700 transition-all duration-200"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

// Admin Login Component
const AdminLogin: React.FC<{
  onLogin: () => void;
  onBack: () => void;
}> = ({ onLogin, onBack }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Demo credentials
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Demo authentication - in real app, this would be a backend call
    if (email === 'admin@gdcl.gov.gh' && password === 'admin123') {
      onLogin();
    } else {
      setError('Invalid credentials. Try admin@gdcl.gov.gh / admin123');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-violet-600 mb-6 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-violet-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Admin Login</h1>
            <p className="text-gray-500 text-sm mt-1">Access the admin dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                placeholder="admin@gdcl.gov.gh"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-6 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-medium rounded-xl hover:from-violet-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs text-gray-400">
              Demo: admin@gdcl.gov.gh / admin123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Admin Dashboard Component
const AdminDashboard: React.FC = () => {
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'accepted' | 'denied'>('all');
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'applicants'>('dashboard');

  const filteredApplicants =
    filter === 'all' ? applicants : applicants.filter(a => a.status === filter);

  const stats = {
    total: applicants.length,
    pending: applicants.filter(a => a.status === 'pending').length,
    accepted: applicants.filter(a => a.status === 'accepted').length,
    denied: applicants.filter(a => a.status === 'denied').length
  };

  const schoolData = [
  ];

  const monthlyData = [
  ];

  const statusData = [
    { name: 'Pending', value: stats.pending },
    { name: 'Accepted', value: stats.accepted },
    { name: 'Denied', value: stats.denied }
  ].filter(item => item.value > 0);

  const handleAccept = (id: string) => {
    setApplicants(prev =>
      prev.map(app => (app.id === id ? { ...app, status: 'accepted' } : app))
    );
  };

  const handleDeny = (id: string) => {
    setApplicants(prev =>
      prev.map(app => (app.id === id ? { ...app, status: 'denied' } : app))
    );
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="inline-flex items-center px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </span>
        );
      case 'accepted':
        return (
          <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
            <CheckCircle className="w-3 h-3 mr-1" />
            Accepted
          </span>
        );
      case 'denied':
        return (
          <span className="inline-flex items-center px-3 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">
            <XCircle className="w-3 h-3 mr-1" />
            Denied
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Tab Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-4 py-4">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-violet-100 text-violet-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="flex items-center space-x-2">
                <BarChart3 className="w-4 h-4" />
                <span>Dashboard</span>
              </span>
            </button>
            <button
              onClick={() => setActiveTab('applicants')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                activeTab === 'applicants'
                  ? 'bg-violet-100 text-violet-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span>Applicants</span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'dashboard' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              {
                label: 'Total Applications',
                value: stats.total,
                icon: Users,
                color: 'bg-violet-500',
                bg: 'bg-violet-100'
              },
              {
                label: 'Pending',
                value: stats.pending,
                icon: Clock,
                color: 'bg-yellow-500',
                bg: 'bg-yellow-100'
              },
              {
                label: 'Accepted',
                value: stats.accepted,
                icon: CheckCircle,
                color: 'bg-green-500',
                bg: 'bg-green-100'
              },
              {
                label: 'Denied',
                value: stats.denied,
                icon: XCircle,
                color: 'bg-red-500',
                bg: 'bg-red-100'
              }
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color.replace('bg-', 'text-')}`} />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Monthly Applications</h3>
              {monthlyData.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} />
                    <Tooltip />
                    <Line type="monotone" dataKey="applications" stroke="#8B5CF6" strokeWidth={2} dot={{ fill: '#8B5CF6' }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-[250px] text-gray-400">
                  <div className="text-center">
                    <BarChart3 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No applications yet</p>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Application Status</h3>
              {statusData.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => {
                        const colors = ['#F59E0B', '#10B981', '#EF4444'];
                        const colorIndex = entry.name === 'Pending' ? 0 : entry.name === 'Accepted' ? 1 : 2;
                        return <Cell key={`cell-${index}`} fill={colors[colorIndex]} />;
                      })}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-[250px] text-gray-400">
                  <div className="text-center">
                    <BarChart3 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No applications yet</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Applications by School</h3>
            {schoolData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={schoolData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                  <YAxis stroke="#9ca3af" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[300px] text-gray-400">
                <div className="text-center">
                  <BarChart3 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No applications yet</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'applicants' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { key: 'all' as const, label: 'All', count: stats.total },
              { key: 'pending' as const, label: 'Pending', count: stats.pending },
              { key: 'accepted' as const, label: 'Accepted', count: stats.accepted },
              { key: 'denied' as const, label: 'Denied', count: stats.denied }
            ].map(item => (
              <button
                key={item.key}
                onClick={() => setFilter(item.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === item.key
                    ? 'bg-violet-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {item.label} ({item.count})
              </button>
            ))}
          </div>

          {/* Applicants List */}
          <div className="space-y-4">
            {filteredApplicants.map(applicant => (
              <div
                key={applicant.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <User className="w-6 h-6 text-violet-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 text-lg">{applicant.fullName}</h3>
                        <div className="text-sm text-gray-500 space-y-1 mt-1">
                          <div className="flex items-center space-x-1">
                            <Mail className="w-3 h-3" />
                            <span>{applicant.email}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Phone className="w-3 h-3" />
                            <span>{applicant.phone}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col sm:items-end space-y-2">
                      {getStatusBadge(applicant.status)}
                      <span className="text-xs text-gray-400">
                        Applied {new Date(applicant.submittedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-gray-400 text-xs">School</p>
                      <p className="font-medium text-gray-700">{applicant.school}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">Course</p>
                      <p className="font-medium text-gray-700">{applicant.course}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">Year</p>
                      <p className="font-medium text-gray-700">Year {applicant.yearOfStudy}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">Type</p>
                      <p className="font-medium text-gray-700 capitalize">{applicant.internshipType}</p>
                    </div>
                  </div>

                  {applicant.complaintDetails && (
                    <div className="mt-4 pt-4 border-t">
                      <div className="bg-amber-50 rounded-lg p-3 text-sm">
                        <p className="font-medium text-amber-800">
                          Category: {applicant.complaintCategory || 'General'}
                        </p>
                        <p className="text-amber-700 mt-1">{applicant.complaintDetails}</p>
                      </div>
                    </div>
                  )}

                  <div className="mt-4 pt-4 border-t flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedApplicant(applicant)}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors flex items-center space-x-1"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View Details</span>
                    </button>
                    <button className="px-4 py-2 bg-violet-50 text-violet-700 rounded-lg text-sm font-medium hover:bg-violet-100 transition-colors flex items-center space-x-1">
                      <Download className="w-4 h-4" />
                      <span>{applicant.documentName}</span>
                    </button>
                    {applicant.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleAccept(applicant.id)}
                          className="px-4 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors flex items-center space-x-1"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>Accept</span>
                        </button>
                        <button
                          onClick={() => handleDeny(applicant.id)}
                          className="px-4 py-2 bg-red-50 text-red-700 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors flex items-center space-x-1"
                        >
                          <XCircle className="w-4 h-4" />
                          <span>Deny</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {filteredApplicants.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-gray-300" />
                </div>
                <p className="text-gray-500">No applicants found in this category.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Applicant Detail Modal */}
      {selectedApplicant && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">Applicant Details</h2>
                <button
                  onClick={() => setSelectedApplicant(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center">
                    <User className="w-8 h-8 text-violet-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {selectedApplicant.fullName}
                    </h3>
                    {getStatusBadge(selectedApplicant.status)}
                  </div>
                </div>

                <div className="grid gap-4">
                  {[
                    { label: 'Email', value: selectedApplicant.email },
                    { label: 'Phone', value: selectedApplicant.phone },
                    { label: 'School', value: selectedApplicant.school },
                    { label: 'Course', value: selectedApplicant.course },
                    { label: 'Year of Study', value: `Year ${selectedApplicant.yearOfStudy}` },
                    { label: 'Internship Type', value: selectedApplicant.internshipType },
                    { label: 'Start Date', value: selectedApplicant.startDate },
                    { label: 'End Date', value: selectedApplicant.endDate },
                    { label: 'Document', value: selectedApplicant.documentName }
                  ].map((field, index) => (
                    <div key={index} className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-500">{field.label}</span>
                      <span className="text-sm font-medium text-gray-700">{field.value}</span>
                    </div>
                  ))}
                </div>

                {selectedApplicant.complaintDetails && (
                  <div className="bg-amber-50 rounded-xl p-4">
                    <p className="text-sm font-medium text-amber-800">
                      Complaint/Notes ({selectedApplicant.complaintCategory || 'General'})
                    </p>
                    <p className="text-sm text-amber-700 mt-1">{selectedApplicant.complaintDetails}</p>
                  </div>
                )}

                <div className="flex gap-2 pt-4">
                  {selectedApplicant.status === 'pending' && (
                    <>
                      <button
                        onClick={() => {
                          handleAccept(selectedApplicant.id);
                          setSelectedApplicant(null);
                        }}
                        className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => {
                          handleDeny(selectedApplicant.id);
                          setSelectedApplicant(null);
                        }}
                        className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
                      >
                        Deny
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Footer Component
const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-violet-600 rounded-lg flex items-center justify-center">
                <Star className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">G.D.C.L</span>
            </div>
            <p className="text-gray-400 text-sm">
              Ghana Digital Communications Limited - Empowering Ghana's digital future through innovative internship programs.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="hover:text-white cursor-pointer transition-colors">Home</li>
              <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-white cursor-pointer transition-colors">Programs</li>
              <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>info@gdcl.gov.gh</li>
              <li>+233 30 123 4567</li>
              <li>Accra, Ghana</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          © 2024 Ghana Digital Communications Limited. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

// Main App Component
const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAdmin, setIsAdmin] = useState(false);

  const handleLogout = useCallback(() => {
    setIsAdmin(false);
    setCurrentPage('home');
  }, []);

  const handleAdminLogin = useCallback(() => {
    setIsAdmin(true);
    setCurrentPage('admin-dashboard');
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'about':
        return <AboutPage />;
      case 'apply':
        return (
          <ApplicationForm
            onComplete={() => setCurrentPage('success')}
            onBack={() => setCurrentPage('home')}
          />
        );
      case 'success':
        return <SuccessPage onGoHome={() => setCurrentPage('home')} />;
      case 'admin-login':
        return (
          <AdminLogin
            onLogin={handleAdminLogin}
            onBack={() => setCurrentPage('home')}
          />
        );
      case 'admin-dashboard':
        return <AdminDashboard />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isAdmin={isAdmin}
        onLogout={handleLogout}
      />
      <main className="flex-1">{renderPage()}</main>
      {currentPage !== 'admin-login' &&
        currentPage !== 'success' && <Footer />}
    </div>
  );
};

export default App;
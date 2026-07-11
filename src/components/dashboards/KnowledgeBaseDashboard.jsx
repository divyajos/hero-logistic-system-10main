import React, { useState } from 'react';
import { Search, BookOpen, ChevronRight, HelpCircle, FileText, Settings, Truck, ArrowLeft } from 'lucide-react';

export default function KnowledgeBaseDashboard() {
  const [view, setView] = useState('home'); // 'home', 'category', 'article'
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { title: 'Getting Started', icon: BookOpen, desc: 'Basic setup and configuration guides', count: 12 },
    { title: 'Fleet Management', icon: Truck, desc: 'Managing vehicles, maintenance, and assets', count: 24 },
    { title: 'Billing & Subscriptions', icon: FileText, desc: 'Invoices, payments, and plan upgrades', count: 8 },
    { title: 'Account Settings', icon: Settings, desc: 'User roles, permissions, and company profile', count: 15 },
  ];

  const popularArticles = [
    'How to assign a driver to a new load?',
    'Understanding the financial performance metrics',
    'Step-by-step guide to updating company details',
    'Troubleshooting: Asset tracking not updating',
    'Setting up automated billing reports'
  ];

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    setView('category');
  };

  const handleArticleClick = (article) => {
    setSelectedArticle(article);
    setView('article');
  };

  const handleBack = () => {
    if (view === 'article' && selectedCategory) {
      setView('category');
    } else {
      setView('home');
      setSelectedCategory(null);
      setSearchQuery('');
    }
  };

  if (view === 'article') {
    return (
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        <button onClick={handleBack} className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <div className="bg-white rounded-3xl border border-gray-150 p-8 shadow-xs">
          <h1 className="text-2xl font-black text-gray-900 mb-6">{selectedArticle}</h1>
          <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
            <p>This is a detailed guide on <strong>{selectedArticle}</strong>.</p>
            <p>Here you would typically find step-by-step instructions, troubleshooting tips, and best practices related to the topic.</p>
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl mt-6">
              <h4 className="font-bold text-gray-900 mb-2 text-base">Key Takeaways</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>Ensure all system settings are configured correctly.</li>
                <li>Review your entered data carefully before submitting.</li>
                <li>Contact support via the ticketing system if the issue persists.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'category') {
    const CatIcon = selectedCategory.icon;
    return (
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        <button onClick={handleBack} className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Back to Knowledge Base
        </button>
        <div className="bg-white rounded-3xl border border-gray-150 p-8 space-y-6 shadow-xs">
          <div className="flex items-center gap-4 border-b border-gray-100 pb-6">
            <div className="w-16 h-16 rounded-2xl bg-yellow-50 flex items-center justify-center text-yellow-600">
               {CatIcon && <CatIcon className="w-8 h-8" />}
            </div>
            <div>
              <h1 className="text-2xl font-black text-gray-900">{selectedCategory.title}</h1>
              <p className="text-gray-500 mt-1">{selectedCategory.desc}</p>
            </div>
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-tight">Articles in this category</h2>
            <div className="space-y-3">
              {popularArticles.map((article, i) => (
                <div key={i} onClick={() => handleArticleClick(`${selectedCategory.title}: ${article}`)} className="flex justify-between items-center p-4 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors border border-transparent hover:border-gray-200 group">
                   <div className="flex items-center gap-3">
                     <FileText className="w-4 h-4 text-gray-400 group-hover:text-yellow-500 transition-colors" />
                     <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors">{article}</span>
                   </div>
                   <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-yellow-500 transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const filteredArticles = popularArticles.filter(a => a.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredCategories = categories.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.desc.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header & Search */}
      <div className="bg-[#0B0B0B] text-white rounded-3xl p-8 border border-gray-800 flex flex-col items-center justify-center text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#334155_1.2px,transparent_1.2px)] [background-size:16px_16px] opacity-20"></div>
        
        <div className="relative z-10 max-w-2xl w-full space-y-6">
          <HelpCircle className="w-12 h-12 text-yellow-400 mx-auto" />
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">How can we help you?</h1>
            <p className="text-gray-400 mt-2 text-sm">Search our extensive knowledge base or browse categories below</p>
          </div>
          
          <div className="relative w-full">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for articles, guides, or FAQs..." 
              className="w-full pl-12 pr-4 py-4 bg-[#121824] border border-gray-800 rounded-2xl text-base focus:outline-none focus:border-yellow-400 text-white placeholder-gray-600 transition-colors shadow-inner"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {searchQuery ? (
          <div className="lg:col-span-3 space-y-6">
            <h2 className="text-lg font-black text-gray-900 tracking-tight uppercase">Search Results for "{searchQuery}"</h2>
            
            {filteredCategories.length > 0 && (
              <div className="space-y-4 mb-6">
                <h3 className="text-sm font-bold text-gray-500 uppercase">Categories</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredCategories.map((cat, i) => {
                    const Icon = cat.icon;
                    return (
                      <div key={i} onClick={() => handleCategoryClick(cat)} className="bg-white p-6 rounded-3xl border border-gray-150 hover:border-yellow-400 hover:shadow-md transition-all cursor-pointer group">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-500 group-hover:bg-yellow-400 group-hover:text-slate-900 transition-colors flex-shrink-0">
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-gray-900 mb-1">{cat.title}</h3>
                            <p className="text-xs text-gray-500 mb-3">{cat.desc}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-500 uppercase">Articles</h3>
              {filteredArticles.length > 0 ? (
                <div className="bg-white rounded-3xl border border-gray-150 p-6 space-y-4 shadow-xs">
                  {filteredArticles.map((article, i) => (
                    <div key={i} onClick={() => handleArticleClick(article)} className="flex justify-between items-center group cursor-pointer border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-start gap-3">
                        <FileText className="w-4 h-4 text-gray-400 mt-0.5 group-hover:text-yellow-500 transition-colors flex-shrink-0" />
                        <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors leading-snug">{article}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-yellow-500 transition-colors flex-shrink-0 ml-2" />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No articles found.</p>
              )}
            </div>
          </div>
        ) : (
          <>
            {/* Categories */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-lg font-black text-gray-900 tracking-tight uppercase">Browse Categories</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {categories.map((cat, i) => {
                  const Icon = cat.icon;
                  return (
                    <div key={i} onClick={() => handleCategoryClick(cat)} className="bg-white p-6 rounded-3xl border border-gray-150 hover:border-yellow-400 hover:shadow-md transition-all cursor-pointer group">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-500 group-hover:bg-yellow-400 group-hover:text-slate-900 transition-colors flex-shrink-0">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-gray-900 mb-1">{cat.title}</h3>
                          <p className="text-xs text-gray-500 mb-3">{cat.desc}</p>
                          <span className="text-[10px] font-black uppercase tracking-wider text-yellow-600 bg-yellow-50 px-2 py-1 rounded">
                            {cat.count} Articles
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Popular Articles */}
            <div className="space-y-6">
              <h2 className="text-lg font-black text-gray-900 tracking-tight uppercase">Popular Articles</h2>
              <div className="bg-white rounded-3xl border border-gray-150 p-6 space-y-4 shadow-xs">
                {popularArticles.map((article, i) => (
                  <div key={i} onClick={() => handleArticleClick(article)} className="flex justify-between items-center group cursor-pointer border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                    <div className="flex items-start gap-3">
                      <FileText className="w-4 h-4 text-gray-400 mt-0.5 group-hover:text-yellow-500 transition-colors flex-shrink-0" />
                      <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors leading-snug">{article}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-yellow-500 transition-colors flex-shrink-0 ml-2" />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

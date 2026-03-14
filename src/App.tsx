import React, { useState } from 'react';
import { Heart, MoreHorizontal, Circle, Home, Megaphone, User, MapPin, ChevronLeft, Search } from 'lucide-react';

// --- Mock Data ---
const MOCK_USERS = [
  { name: '陶', year: '86年', edu: '本科', loc: '吉林市', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop' },
  { name: 'Leïʒang', year: '99年', edu: '本科', loc: '吉林省吉林市', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop' },
  { name: '小鲁', year: '03年', edu: '专科', loc: '吉林省吉林市船...', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop' },
  { name: 'Halyang', year: '92年', edu: '本科', loc: '吉林市', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop' },
  { name: '哈哈', year: '95年', edu: '本科', loc: '吉林', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop' },
  { name: '奶茶不加冰', year: '93年', edu: '专科', loc: '吉林市', img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop' },
  { name: 'Angel', year: '97年', edu: '本科', loc: '吉林市磐石市', img: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&h=200&fit=crop' },
  { name: '阳光一萌', year: '80年', edu: '专科', loc: '吉林', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop' },
];

const MOCK_ACTIVITIES = [
  { title: '一起看电影', loc: '长春', tags: ['招募中', '免费团'], count: 2, img: 'https://picsum.photos/seed/a1/200/200' },
  { title: '社交交友聊天', loc: '长春本地', tags: ['招募中', '免费团'], count: 8, img: 'https://picsum.photos/seed/a2/200/200' },
  { title: '人生解惑', loc: '网络', tags: ['招募中', '免费团'], count: 3, img: 'https://picsum.photos/seed/a3/200/200' },
  { title: '吃饭，喝酒', loc: '松原市江北东镇国际', tags: ['招募中', '免费团'], count: 2, img: 'https://picsum.photos/seed/a4/200/200' },
  { title: '周末剧本杀', loc: '吉林市昌邑区', tags: ['招募中', 'AA制'], count: 6, img: 'https://picsum.photos/seed/a5/200/200' },
];

// --- Components ---

function HomePage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [activeTab, setActiveTab] = useState('吉林吉友搭子');
  const [currentSlide, setCurrentSlide] = useState(0);
  const tabs = ['吉林吉友搭子', '主题活动', '交友', '恋爱服务'];

  const carouselImages = [
    { img: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&h=400&fit=crop', title: '吉林吉友搭子', desc: '孤单不在 搭子快来' },
    { img: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800&h=400&fit=crop', title: '寻觅伴侣', desc: '找到那个懂你的人' },
    { img: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&h=400&fit=crop', title: '吉友派对', desc: '不做单身汪 相亲来帮忙' },
  ];

  return (
    <div className="w-full h-full overflow-y-auto pb-20 bg-white scrollbar-hide relative">
      {/* Header */}
      <div className="absolute top-0 w-full flex justify-between items-center px-4 pt-12 pb-2 z-30">
        <div className="flex items-center gap-2">
          <Heart className="text-pink-500 fill-pink-500" size={20} />
          <span className="text-white font-bold text-lg drop-shadow-md">二三里单身男女</span>
        </div>
        <div className="flex items-center gap-3 bg-black/20 backdrop-blur-md rounded-full px-3 py-1 border border-white/20">
          <MoreHorizontal className="text-white" size={18} />
          <div className="w-px h-4 bg-white/30" />
          <Circle className="text-white" size={18} />
        </div>
      </div>

      {/* Carousel & Search Box */}
      <div className="relative w-full h-[500px]">
        <div 
          className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide w-full h-full"
          onScroll={(e) => {
            const scrollLeft = e.currentTarget.scrollLeft;
            const width = e.currentTarget.clientWidth;
            setCurrentSlide(Math.round(scrollLeft / width));
          }}
        >
          {carouselImages.map((item, idx) => (
            <div 
              key={idx} 
              className="min-w-full snap-center relative h-full cursor-pointer" 
              onClick={() => idx === 0 ? onNavigate('partner') : null}
            >
              <img src={item.img} className="w-full h-full object-cover" alt={item.title} referrerPolicy="no-referrer" />
              {/* Top gradient for header readability */}
              <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/50 to-transparent pointer-events-none"></div>
              {/* Bottom gradient for transition to white background */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
            </div>
          ))}
        </div>
        {/* Indicators */}
        <div className="absolute bottom-12 left-0 right-0 flex justify-center gap-1.5 z-10 pointer-events-none">
          {carouselImages.map((_, idx) => (
            <div key={idx} className={`h-1.5 rounded-full transition-all ${currentSlide === idx ? 'w-5 bg-white shadow-sm' : 'w-1.5 bg-white/60'}`} />
          ))}
        </div>

        {/* Search Box (Floating) */}
        <div className="absolute -bottom-6 left-0 right-0 px-4 z-20">
          <div className="bg-white rounded-full px-4 py-3.5 flex items-center shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-gray-100">
            <Search size={18} className="text-gray-400" />
            <input 
              type="text" 
              placeholder="搜索搭子、活动或用户..." 
              className="bg-transparent border-none outline-none text-gray-800 ml-2 w-full text-sm placeholder:text-gray-400" 
            />
          </div>
        </div>
      </div>

      {/* Quick Nav Icons */}
      <div className="px-4 mt-12 grid grid-cols-4 gap-y-4">
        {[
          { name: '找搭子', icon: <User size={20} className="text-white" />, color: 'from-blue-400 to-blue-600', action: () => onNavigate('partner') },
          { name: '派对活动', icon: <Megaphone size={20} className="text-white" />, color: 'from-orange-400 to-orange-600' },
          { name: '寻觅伴侣', icon: <Heart size={20} className="text-white" />, color: 'from-pink-400 to-rose-600' },
          { name: '恋爱课堂', icon: <Circle size={20} className="text-white" />, color: 'from-indigo-400 to-purple-600' },
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col items-center gap-2 cursor-pointer" onClick={item.action}>
            <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center shadow-md`}>
              {item.icon}
            </div>
            <span className="text-gray-700 text-xs font-medium">{item.name}</span>
          </div>
        ))}
      </div>

      {/* Banner */}
      <div className="px-4 mt-3">
        <div className="w-full h-20 bg-gradient-to-r from-red-600 to-red-500 rounded-xl flex flex-col items-center justify-center relative overflow-hidden shadow-lg">
          <div className="text-white font-bold text-xl italic tracking-wider drop-shadow-md">浪漫长春 吉人吉语</div>
          <div className="bg-white/20 px-3 py-0.5 rounded-full text-[10px] text-white mt-1">
            吉林市青年人才健康社交嘉年华
          </div>
        </div>
      </div>

      {/* Tabs (Image 2 Style) */}
      <div className="flex space-x-6 px-4 py-4 mt-2 overflow-x-auto scrollbar-hide sticky top-0 bg-white z-20">
        {tabs.map(tab => (
          <div
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="relative flex flex-col items-center whitespace-nowrap cursor-pointer"
          >
            <span className={`text-base transition-colors ${activeTab === tab ? 'text-black font-bold' : 'text-gray-500'}`}>
              {tab}
            </span>
            {activeTab === tab && (
              <div className="absolute -bottom-1.5 w-6 h-1 bg-yellow-400 rounded-full" />
            )}
          </div>
        ))}
      </div>

      {/* User Cards Grid */}
      <div className="px-4 mt-1 grid grid-cols-2 gap-3 pb-6">
        {MOCK_USERS.map((user, idx) => (
          <div key={idx} className="bg-white rounded-xl overflow-hidden flex flex-col shadow-sm border border-gray-100">
            <div className="relative w-full pt-[100%]">
              <img src={user.img} alt={user.name} className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="p-2.5 flex flex-col gap-1.5">
              <div className="text-gray-900 text-sm font-medium truncate">{user.name}</div>
              <div className="flex gap-1.5">
                <span className="bg-gray-100 text-gray-600 text-[10px] px-2 py-0.5 rounded-full">{user.year}</span>
                <span className="bg-gray-100 text-gray-600 text-[10px] px-2 py-0.5 rounded-full">{user.edu}</span>
              </div>
              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center text-gray-500 text-[10px] truncate max-w-[65%]">
                  <MapPin size={10} className="mr-0.5 shrink-0" />
                  <span className="truncate">{user.loc}</span>
                </div>
                <button className="bg-teal-50 text-teal-600 text-[10px] px-3 py-1 rounded-full shrink-0 font-medium">
                  查看
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PartnerPage({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState('全部搭子');

  return (
    <div className="w-full h-full bg-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-3 flex items-center relative z-10">
        <ChevronLeft size={24} className="text-black cursor-pointer" onClick={onBack} />
        <span className="absolute left-1/2 -translate-x-1/2 font-medium text-lg">吉林吉友搭子</span>
      </div>

      {/* Tabs */}
      <div className="bg-white flex px-12 pt-2 border-b border-gray-100">
        <div 
          className="flex-1 flex flex-col items-center cursor-pointer"
          onClick={() => setActiveTab('全部搭子')}
        >
          <span className={`pb-2 font-medium ${activeTab === '全部搭子' ? 'text-teal-500' : 'text-gray-500'}`}>全部搭子</span>
          <div className={`w-8 h-0.5 rounded-full ${activeTab === '全部搭子' ? 'bg-teal-500' : 'bg-transparent'}`} />
        </div>
        <div 
          className="flex-1 flex flex-col items-center cursor-pointer"
          onClick={() => setActiveTab('我参与的')}
        >
          <span className={`pb-2 font-medium ${activeTab === '我参与的' ? 'text-teal-500' : 'text-gray-500'}`}>我参与的</span>
          <div className={`w-8 h-0.5 rounded-full ${activeTab === '我参与的' ? 'bg-teal-500' : 'bg-transparent'}`} />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 pb-24">
        {MOCK_ACTIVITIES.map((act, idx) => (
          <div key={idx} className="bg-white rounded-xl p-3 flex gap-3 shadow-sm border border-gray-50">
            <img src={act.img} alt={act.title} className="w-20 h-20 rounded-lg object-cover shrink-0" referrerPolicy="no-referrer" />
            <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
              <div>
                <h3 className="text-gray-900 font-bold text-base truncate">{act.title}</h3>
                <p className="text-gray-400 text-xs mt-1 truncate">{act.loc}</p>
              </div>
              <div className="flex gap-1.5 mt-2">
                {act.tags.map(tag => (
                  <span key={tag} className="bg-teal-400 text-white text-[10px] px-2 py-0.5 rounded-full shrink-0">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-gray-400 text-[10px] mt-1.5">招募人数：{act.count} 人</p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Button */}
      <div className="absolute bottom-6 left-4 right-4">
        <button className="w-full bg-teal-400 text-white font-medium text-lg py-3.5 rounded-full shadow-lg shadow-teal-400/30 active:scale-[0.98] transition-transform">
          发布搭子
        </button>
      </div>
    </div>
  );
}

function BottomNav({ current, onChange }: { current: string, onChange: (tab: string) => void }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 pb-safe z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.02)]">
      <div className="flex justify-around items-center py-2">
        <div className="flex flex-col items-center gap-1 cursor-pointer" onClick={() => onChange('home')}>
          <Home size={24} className={current === 'home' ? 'text-teal-500' : 'text-gray-400'} />
          <span className={`text-[10px] ${current === 'home' ? 'text-teal-500' : 'text-gray-400'}`}>首页</span>
        </div>
        <div className="flex flex-col items-center gap-1 cursor-pointer" onClick={() => onChange('activities')}>
          <Megaphone size={24} className={current === 'activities' ? 'text-teal-500' : 'text-gray-400'} />
          <span className={`text-[10px] ${current === 'activities' ? 'text-teal-500' : 'text-gray-400'}`}>活动</span>
        </div>
        <div className="flex flex-col items-center gap-1 cursor-pointer" onClick={() => onChange('mine')}>
          <User size={24} className={current === 'mine' ? 'text-teal-500' : 'text-gray-400'} />
          <span className={`text-[10px] ${current === 'mine' ? 'text-teal-500' : 'text-gray-400'}`}>我的</span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentTab, setCurrentTab] = useState('home');

  return (
    <div className="w-full h-screen bg-white flex justify-center font-sans">
      <div className="w-full max-w-md h-full relative overflow-hidden bg-white shadow-2xl">
        {currentPage === 'home' ? (
          <HomePage onNavigate={setCurrentPage} />
        ) : (
          <PartnerPage onBack={() => setCurrentPage('home')} />
        )}
        
        {currentPage === 'home' && (
          <BottomNav current={currentTab} onChange={setCurrentTab} />
        )}
      </div>
    </div>
  );
}

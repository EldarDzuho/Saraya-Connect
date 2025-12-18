import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderTree, 
  Tag, 
  Store, 
  Building2, 
  MapPin, 
  Calendar,
  CalendarDays,
  ChevronDown,
  Video,
  Sparkles,
  Image,
  Grid3x3,
  Star,
  Compass,
  Zap,
  Wrench,
  Smartphone,
  Volume2,
  Home,
  Hand,
  Camera,
  Monitor,
  LayoutGrid,
  Layers
  , ChevronLeft, ChevronRight
} from 'lucide-react';

const sites = [
  { id: 'explore-sarajevo', name: 'Explore Sarajevo' },
  { id: 'hotspot', name: 'Hotspot' },
  { id: 'pametno-odabrano', name: 'Pametno Odabrano' },
];

const navigationBySite = {
  'explore-sarajevo': [
    { section: 'DASHBOARD', items: [
      { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ]},
    { section: 'CRM', items: [
      { name: 'Brands', href: '/brands', icon: Store },
    ]},

    { section: 'CONTENT', items: [
      { name: 'Businesses', href: '/businesses', icon: Building2 },
      { name: 'Attractions', href: '/attractions', icon: MapPin },
      { name: 'Events', href: '/events', icon: Calendar },
      { name: 'Sub-events', href: '/sub-events', icon: CalendarDays },
    ]},
    { section: 'TAXONOMIES', items: [
      { name: 'Categories', href: '/categories', icon: FolderTree },
      { name: 'Types', href: '/types', icon: Tag },
      { name: 'Sections', href: '/sections', icon: Layers },
    ]},
  ],
  'hotspot': [
    // TODO: Remove redirect once Hotspot pages are complete
    // Temporarily redirecting to external admin panel
    { section: 'DASHBOARD', items: [
      { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ]},
    { section: 'GLOBAL', items: [
      { name: 'Hero Video', href: '/hero-video', icon: Video },
      { name: 'Chips', href: '/chips', icon: Sparkles },
      { name: 'Hero Banner', href: '/hero-banner', icon: Image },
      { name: 'Blocks', href: '/blocks', icon: Grid3x3 },
      { name: 'Footer', href: '/footer', icon: LayoutGrid },
    ]},
    { section: 'SELECTIONS', items: [
      { name: 'Editors Picks', href: '/editors-picks', icon: Star },
      { name: 'Discovery', href: '/discovery', icon: Compass },
      { name: 'Quick Fun', href: '/quick-fun', icon: Zap },
      { name: 'Utilities', href: '/utilities', icon: Wrench },
    ]},
  ],
  'pametno-odabrano': [
    { section: 'DASHBOARD', items: [
      { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ]},
    { section: 'CONTENT', items: [
      { name: 'Products', href: '/pametno/products', icon: Smartphone },
      { name: 'Brands', href: '/pametno/brands', icon: Store },
      { name: 'Categories', href: '/pametno/categories', icon: FolderTree },
      { name: 'Tags', href: '/pametno/tags', icon: Tag },
      { name: 'Collections', href: '/pametno/collections', icon: Layers },
    ]},
  ],
};

export default function Sidebar() {
  const [currentSite, setCurrentSite] = useState(() => {
    const savedSite = localStorage.getItem('currentSite');
    return sites.find(site => site.id === savedSite) || sites[0];
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const saved = localStorage.getItem('sidebarCollapsed');
    return saved === 'true';
  });

  const handleSiteChange = (site: typeof sites[0]) => {
    // TODO: Remove this redirect once Hotspot pages are complete
    if (site.id === 'hotspot') {
      window.location.href = 'https://hs.sarayasolutions.com/admin/';
      return;
    }
    
    setCurrentSite(site);
    localStorage.setItem('currentSite', site.id);
    // Dispatch custom event to notify other components
    window.dispatchEvent(new Event('site-changed'));
    setIsDropdownOpen(false);
  };

  const currentNavigation = navigationBySite[currentSite.id as keyof typeof navigationBySite];

  const toggleCollapse = () => {
    const next = !isCollapsed;
    setIsCollapsed(next);
    localStorage.setItem('sidebarCollapsed', next ? 'true' : 'false');
    // notify layout if needed
    window.dispatchEvent(new Event('sidebar-toggled'));
  };

  return (
    <div className={`flex flex-col ${isCollapsed ? 'w-20' : 'w-64'} bg-gray-900`}>
      <div className="h-16 bg-gray-800 p-3 flex items-center gap-2">
        <div className={`flex items-center gap-2 flex-1 min-w-0 ${isCollapsed ? 'justify-center' : ''}`}>
          {!isCollapsed && (
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="font-semibold text-sm text-white truncate text-left"
              aria-haspopup="true"
              aria-expanded={isDropdownOpen}
              title={`Sajt: ${currentSite.name}`}
            >
              {currentSite.name}
            </button>
          )}

          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="ml-2 flex items-center justify-center h-9 w-9 rounded-md text-white bg-gradient-to-br from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 shadow-md transition-colors"
            aria-label="Promijeni sajt"
            title="Promijeni sajt"
          >
            <ChevronDown className={`h-5 w-5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          <button
            onClick={toggleCollapse}
            className="ml-2 flex items-center justify-center h-9 w-9 rounded-md text-white bg-gradient-to-br from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 shadow-md transition-colors"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={isCollapsed ? 'Expand' : 'Collapse'}
          >
            {isCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </button>
        </div>

        {isDropdownOpen && (
          <div className="absolute z-10 mt-12 left-12 w-58 bg-gray-800 rounded-lg shadow-lg border border-gray-700">
            {sites.map((site) => (
              <button
                key={site.id}
                onClick={() => handleSiteChange(site)}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-700 first:rounded-t-lg last:rounded-b-lg ${
                  currentSite.id === site.id ? 'text-white bg-gray-700' : 'text-gray-300'
                }`}
              >
                {site.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-6">
        {currentNavigation.map((section) => (
          <div key={section.section}>
            {!isCollapsed && (
              <h3 className="px-3 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                {section.section}
              </h3>
            )}
            <div className="space-y-1">
              {section.items.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    `flex items-center ${isCollapsed ? 'justify-center' : ''} px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      isActive
                        ? 'bg-gray-800 text-white'
                        : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                    }`
                  }
                  title={item.name}
                >
                  <item.icon className={`${isCollapsed ? '' : 'mr-3'} h-4 w-4`} />
                  {!isCollapsed && item.name}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </div>
  );
}

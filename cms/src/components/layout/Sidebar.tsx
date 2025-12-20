'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Building2,
  MapPin,
  Calendar,
  Folder,
  Tag,
  Layers,
  Award,
  Settings,
  LogOut,
  Menu,
  X,
  Package,
  ChevronDown,
  ChevronRight,
  Home
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

interface NavItem {
  label: string;
  href?: string;
  icon: React.ElementType;
  children?: { label: string; href: string }[];
}

const exploreNavItems: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Biznisi', href: '/dashboard/businesses', icon: Building2 },
  { label: 'Lokacije', href: '/dashboard/attractions', icon: MapPin },
  { label: 'Događaji', href: '/dashboard/events', icon: Calendar },
  { label: 'Kategorije', href: '/dashboard/categories', icon: Folder },
  { label: 'Tipovi', href: '/dashboard/types', icon: Tag },
  { label: 'Sekcije', href: '/dashboard/sections', icon: Layers },
  { label: 'Brendovi', href: '/dashboard/brands', icon: Award },
  { label: 'Hotspot', href: '/dashboard/hotspot', icon: Home }
];

const pametnoNavItems: NavItem[] = [
  { label: 'Proizvodi', href: '/dashboard/pametno/products', icon: Package },
  { label: 'Kategorije', href: '/dashboard/pametno/categories', icon: Folder },
  { label: 'Brendovi', href: '/dashboard/pametno/brands', icon: Award },
  { label: 'Kolekcije', href: '/dashboard/pametno/collections', icon: Layers },
  { label: 'Tagovi', href: '/dashboard/pametno/tags', icon: Tag }
];

export function Sidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);
  const [expandedSections, setExpandedSections] = React.useState<string[]>(['explore', 'pametno']);
  
  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };
  
  const NavLink = ({ item }: { item: NavItem }) => {
    if (!item.href) return null;
    const isActive = pathname === item.href;
    const Icon = item.icon;
    
    return (
      <Link
        href={item.href}
        className={cn(
          'flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors',
          isActive 
            ? 'bg-blue-50 text-blue-700 font-medium' 
            : 'text-gray-700 hover:bg-gray-100'
        )}
        onClick={() => setIsOpen(false)}
      >
        <Icon className="w-5 h-5" />
        {item.label}
      </Link>
    );
  };
  
  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-5 border-b">
        <h1 className="text-xl font-bold text-gray-900">CMS Admin</h1>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Explore Section */}
        <div>
          <button
            onClick={() => toggleSection('explore')}
            className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider"
          >
            <span>Explore Sarajevo</span>
            {expandedSections.includes('explore') ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>
          {expandedSections.includes('explore') && (
            <div className="mt-2 space-y-1">
              {exploreNavItems.map((item) => (
                <NavLink key={item.href} item={item} />
              ))}
            </div>
          )}
        </div>
        
        {/* Pametno Section */}
        <div>
          <button
            onClick={() => toggleSection('pametno')}
            className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider"
          >
            <span>Pametno Odabrano</span>
            {expandedSections.includes('pametno') ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>
          {expandedSections.includes('pametno') && (
            <div className="mt-2 space-y-1">
              {pametnoNavItems.map((item) => (
                <NavLink key={item.href} item={item} />
              ))}
            </div>
          )}
        </div>
      </nav>
      
      {/* Footer */}
      <div className="p-4 border-t">
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Odjava
        </button>
      </div>
    </div>
  );
  
  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>
      
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Mobile sidebar */}
      <aside className={cn(
        'lg:hidden fixed inset-y-0 left-0 z-40 w-64 bg-white transform transition-transform duration-300',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <SidebarContent />
      </aside>
      
      {/* Desktop sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-64 bg-white border-r">
        <SidebarContent />
      </aside>
    </>
  );
}

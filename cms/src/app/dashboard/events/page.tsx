'use client';

import * as React from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout';
import { Button, Table, Card, Badge, Alert } from '@/components/ui';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import type { Column } from '@/components/ui/Table';

interface Event {
  id: number;
  name: string;
  slug: string;
  description?: string;
  location?: string;
  start_date?: string;
  end_date?: string;
  image?: string;
}

function EventsContent() {
  const [events, setEvents] = React.useState<Event[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  
  const fetchEvents = async () => {
    try {
      const response = await fetch('/api/events');
      const data = await response.json();
      setEvents(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  React.useEffect(() => {
    fetchEvents();
  }, []);
  
  const handleDelete = async (event: Event) => {
    if (!confirm(`Jeste li sigurni da želite obrisati "${event.name}"?`)) return;
    
    try {
      const response = await fetch(`/api/events/${event.id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      
      if (response.ok) {
        setSuccess('Događaj obrisan');
        fetchEvents();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch {
      setError('Greška pri brisanju');
    }
  };
  
  const columns: Column<Event>[] = [
    { key: 'name', header: 'Naziv' },
    { key: 'location', header: 'Lokacija' },
    { 
      key: 'start_date', 
      header: 'Početak',
      render: (e) => e.start_date ? formatDate(e.start_date) : '-'
    },
    { 
      key: 'end_date', 
      header: 'Kraj',
      render: (e) => e.end_date ? formatDate(e.end_date) : '-'
    },
    {
      key: 'actions',
      header: 'Akcije',
      render: (event) => (
        <div className="flex gap-2">
          <Link href={`/dashboard/events/${event.id}`}>
            <Button variant="ghost" size="sm">
              <Pencil className="w-4 h-4" />
            </Button>
          </Link>
          <Button variant="ghost" size="sm" onClick={() => handleDelete(event)}>
            <Trash2 className="w-4 h-4 text-red-500" />
          </Button>
        </div>
      )
    }
  ];
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Događaji</h1>
          <p className="text-gray-500 mt-1">Upravljanje događajima</p>
        </div>
        <Link href="/dashboard/events/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Novi događaj
          </Button>
        </Link>
      </div>
      
      {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}
      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      
      <Card padding="none">
        <Table
          columns={columns}
          data={events}
          keyExtractor={(e) => e.id}
          isLoading={isLoading}
          emptyMessage="Nema događaja"
        />
      </Card>
    </div>
  );
}

export default function EventsPage() {
  return (
    <DashboardLayout>
      <EventsContent />
    </DashboardLayout>
  );
}

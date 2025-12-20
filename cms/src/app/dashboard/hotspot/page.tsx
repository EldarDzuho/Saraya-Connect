'use client';

import * as React from 'react';
import { DashboardLayout } from '@/components/layout';
import { Button, Card, CardHeader, Textarea, Alert } from '@/components/ui';
import { Loader2, Save, RefreshCw } from 'lucide-react';

interface HotspotBlock {
  id: string;
  title: string;
  description: string;
  endpoint: string;
}

const HOTSPOT_BLOCKS: HotspotBlock[] = [
  { id: 'footer', title: 'Footer', description: 'Footer sadržaj i linkovi', endpoint: '/api/hotspot/footer' },
  { id: 'editors-picks', title: "Editor's Picks", description: 'Urednički odabir - istaknute lokacije', endpoint: '/api/hotspot/editors-picks' },
  { id: 'discovery', title: 'Discovery', description: 'Otkrijte Sarajevo sekcija', endpoint: '/api/hotspot/discovery' },
  { id: 'quick-fun', title: 'Quick Fun', description: 'Brza zabava - kratke aktivnosti', endpoint: '/api/hotspot/quick-fun' },
  { id: 'utilities', title: 'Utilities', description: 'Korisni sadržaji i alati', endpoint: '/api/hotspot/utilities' },
];

function HotspotContent() {
  const [blocks, setBlocks] = React.useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = React.useState(true);
  const [savingBlock, setSavingBlock] = React.useState<string | null>(null);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  
  const fetchAllBlocks = async () => {
    setIsLoading(true);
    const blockData: Record<string, string> = {};
    
    for (const block of HOTSPOT_BLOCKS) {
      try {
        const response = await fetch(block.endpoint);
        const data = await response.json();
        blockData[block.id] = JSON.stringify(data, null, 2);
      } catch (error) {
        console.error(`Error fetching ${block.id}:`, error);
        blockData[block.id] = '{}';
      }
    }
    
    setBlocks(blockData);
    setIsLoading(false);
  };
  
  React.useEffect(() => {
    fetchAllBlocks();
  }, []);
  
  const handleSave = async (block: HotspotBlock) => {
    setError('');
    setSavingBlock(block.id);
    
    try {
      // Validate JSON
      const jsonData = JSON.parse(blocks[block.id]);
      
      const response = await fetch(block.endpoint, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jsonData),
        credentials: 'include'
      });
      
      if (response.ok) {
        setSuccess(`${block.title} sačuvan`);
        setTimeout(() => setSuccess(''), 3000);
      } else {
        const data = await response.json();
        setError(data.error || `Greška pri spremanju ${block.title}`);
      }
    } catch (err) {
      if (err instanceof SyntaxError) {
        setError(`Nevažeći JSON format za ${block.title}`);
      } else {
        setError(`Greška pri spremanju ${block.title}`);
      }
    } finally {
      setSavingBlock(null);
    }
  };
  
  const handleBlockChange = (blockId: string, value: string) => {
    setBlocks(prev => ({ ...prev, [blockId]: value }));
  };
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Hotspot Konfiguracija</h1>
          <p className="text-gray-500 mt-1">Upravljanje hotspot blokovima za početnu stranicu</p>
        </div>
        <Button variant="secondary" onClick={fetchAllBlocks}>
          <RefreshCw className="w-4 h-4 mr-2" />
          Osvježi sve
        </Button>
      </div>
      
      {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}
      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      
      <div className="space-y-6">
        {HOTSPOT_BLOCKS.map((block) => (
          <Card key={block.id}>
            <CardHeader 
              title={block.title}
              action={
                <Button 
                  size="sm" 
                  onClick={() => handleSave(block)}
                  disabled={savingBlock === block.id}
                >
                  {savingBlock === block.id ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4 mr-2" />
                  )}
                  Spremi
                </Button>
              }
            />
            <div className="p-6">
              <p className="text-sm text-gray-500 mb-3">{block.description}</p>
              <p className="text-xs text-gray-400 mb-2 font-mono">Endpoint: {block.endpoint}</p>
              <Textarea
                value={blocks[block.id] || '{}'}
                onChange={(e) => handleBlockChange(block.id, e.target.value)}
                rows={10}
                className="font-mono text-sm"
              />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function HotspotPage() {
  return (
    <DashboardLayout>
      <HotspotContent />
    </DashboardLayout>
  );
}

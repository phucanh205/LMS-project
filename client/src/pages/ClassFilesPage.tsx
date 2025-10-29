import { useRoute } from 'wouter';
import DashboardLayout from '@/components/DashboardLayout';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { X, Folder, Eye, Download, FileText, Image as ImageIcon, Film } from 'lucide-react';

// TODO: Remove mock data
const mockFiles = [
  { id: 1, name: '@filename.pdf', type: 'PDF', uploaded: 'Sep 2, 2025', icon: FileText },
  { id: 2, name: '@filename.pdf', type: 'PDF', uploaded: 'Sep 2, 2025', icon: FileText },
  { id: 3, name: '@filename.pdf', type: 'PDF', uploaded: 'Sep 2, 2025', icon: FileText },
  { id: 4, name: '@filename.png', type: 'PNG', uploaded: 'Sep 2, 2025', icon: ImageIcon },
  { id: 5, name: '@filename.png', type: 'PNG', uploaded: 'Sep 2, 2025', icon: ImageIcon },
  { id: 6, name: '@filename.png', type: 'PNG', uploaded: 'Sep 2, 2025', icon: ImageIcon },
  { id: 7, name: '@filename.pdf', type: 'PDF', uploaded: 'Sep 2, 2025', icon: FileText },
  { id: 8, name: '@filename.mp4', type: 'MP4', uploaded: 'Sep 2, 2025', icon: Film },
  { id: 9, name: '@filename.pdf', type: 'PDF', uploaded: 'Sep 2, 2025', icon: FileText },
];

export default function ClassFilesPage() {
  const [, params] = useRoute('/classes/:id/files');
  const classId = params?.id || '1';

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/dashboard' },
              { label: 'Classes', href: '/classes' },
              { label: 'Files' }
            ]}
          />
          <button
            onClick={() => window.history.back()}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
            data-testid="button-close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Folder className="w-8 h-8 text-yellow-500" />
            <div>
              <h1 className="text-3xl font-bold">Class Files</h1>
              <p className="text-sm text-muted-foreground">Giải Tích 1</p>
            </div>
          </div>
          <div className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-lg">
            <span className="text-sm font-medium text-primary">
              <Folder className="w-4 h-4 inline mr-2" />
              12 Files
            </span>
          </div>
        </div>

        <div className="bg-card rounded-lg border border-card-border overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#D6F4FF]">
              <tr>
                <th className="text-left px-6 py-4 font-semibold text-foreground">Name</th>
                <th className="text-left px-6 py-4 font-semibold text-foreground">Type</th>
                <th className="text-left px-6 py-4 font-semibold text-foreground">Uploaded</th>
                <th className="text-left px-6 py-4 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockFiles.map((file, index) => {
                const Icon = file.icon;
                return (
                  <tr key={file.id} className={index % 2 === 0 ? 'bg-card' : 'bg-background'}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-muted-foreground" />
                        <span>{file.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{file.type}</td>
                    <td className="px-6 py-4 text-muted-foreground">{file.uploaded}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-2"
                          data-testid={`button-view-${file.id}`}
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </Button>
                        <Button
                          size="sm"
                          className="gap-2 bg-[#C3F4D9] text-green-900 hover:bg-[#C3F4D9]/90"
                          data-testid={`button-download-${file.id}`}
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-center gap-4 mt-6">
          <button className="text-muted-foreground hover:text-foreground" data-testid="button-prev-page">
            &lt;
          </button>
          <span className="text-sm">Page 1 of 2</span>
          <button className="text-muted-foreground hover:text-foreground" data-testid="button-next-page">
            &gt;
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

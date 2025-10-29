import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Calendar, Filter, RotateCcw, Upload, FolderPlus, X, FileText, File, Image as ImageIcon, Download, Trash2, Link2, CloudUpload, Folder } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

// TODO: Remove mock data
const mockFiles = [
  { id: 1, name: '@filename.doc', class: 'Giải Tích 3', date: 'Sep 15,2025', type: 'DOC', icon: FileText },
  { id: 2, name: '@filename.pdf', class: 'Giải Tích 1', date: 'Sep 2,2025', type: 'PDF', icon: File },
  { id: 3, name: '@filename.img', class: 'Giải Tích 2', date: 'Sep 12,2025', type: 'IMG', icon: ImageIcon },
  { id: 4, name: '@filename.doc', class: 'Giải Tích 3', date: 'Sep 15,2025', type: 'DOC', icon: FileText },
  { id: 5, name: '@filename.img', class: 'Giải Tích 2', date: 'Sep 12,2025', type: 'IMG', icon: ImageIcon },
  { id: 6, name: '@filename.doc', class: 'Giải Tích 3', date: 'Sep 15,2025', type: 'DOC', icon: FileText },
];

export default function FilesPage() {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showViewerModal, setShowViewerModal] = useState(false);
  const [showFolderModal, setShowFolderModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<typeof mockFiles[0] | null>(null);
  const [folderName, setFolderName] = useState('Untitled Folder');
  const [fileNotes, setFileNotes] = useState('');

  const handleFileClick = (file: typeof mockFiles[0]) => {
    setSelectedFile(file);
    setShowViewerModal(true);
  };

  const handleDeleteFile = () => {
    console.log('Deleting file:', selectedFile);
    setShowViewerModal(false);
  };

  const handleCopyLink = () => {
    console.log('Copying link for file:', selectedFile);
  };

  const handleDownload = () => {
    console.log('Downloading file:', selectedFile);
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        <Breadcrumb items={[{ label: 'Home', href: '/dashboard' }, { label: 'Files' }]} />

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold">Files</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Upload and manage documents related to class and personal
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => setShowUploadModal(true)}
              data-testid="button-upload"
            >
              <Upload className="w-4 h-4" />
              Upload
            </Button>
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => setShowFolderModal(true)}
              data-testid="button-new-folder"
            >
              <FolderPlus className="w-4 h-4" />
              New Folder
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-card border border-card-border rounded-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Class</label>
              <Select defaultValue="my-classes">
                <SelectTrigger data-testid="select-class-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="my-classes">My Classes</SelectItem>
                  <SelectItem value="giai-tich-1">Giải Tích 1</SelectItem>
                  <SelectItem value="giai-tich-2">Giải Tích 2</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Date</label>
              <div className="relative">
                <input
                  type="text"
                  defaultValue="Oct 21,2025"
                  className="w-full h-10 px-3 rounded-md border border-input bg-background"
                  data-testid="input-date-filter"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <Select defaultValue="all">
                <SelectTrigger data-testid="select-status-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="recent">Recent</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" data-testid="button-apply-filters">
              <Filter className="w-4 h-4" />
              Apply
            </Button>
            <Button variant="outline" className="gap-2" data-testid="button-reset-filters">
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
          </div>
        </div>

        {/* Files Table */}
        <div className="bg-card border border-card-border rounded-lg overflow-hidden">
          <div className="bg-[#D6F4FF] grid grid-cols-[2fr,1.5fr,1fr,1fr] gap-4 px-6 py-4 font-semibold">
            <div>Name</div>
            <div>Class</div>
            <div>Date</div>
            <div>Type</div>
          </div>

          {mockFiles.map((file, index) => {
            const Icon = file.icon;
            return (
              <button
                key={file.id}
                onClick={() => handleFileClick(file)}
                className={`w-full grid grid-cols-[2fr,1.5fr,1fr,1fr] gap-4 px-6 py-4 items-center text-left hover-elevate active-elevate-2 transition-colors ${
                  index % 2 === 0 ? 'bg-card' : 'bg-background'
                }`}
                data-testid={`file-${file.id}`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-muted-foreground" />
                  <span>{file.name}</span>
                </div>
                <div className="text-muted-foreground">{file.class}</div>
                <div className="text-muted-foreground">{file.date}</div>
                <div>
                  <Badge variant="outline" className="font-medium">
                    {file.type}
                  </Badge>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-4 mt-6">
          <button className="text-muted-foreground hover:text-foreground">&lt;</button>
          <span className="text-sm">Page 1 of 2</span>
          <button className="text-muted-foreground hover:text-foreground">&gt;</button>
        </div>
      </div>

      {/* Upload Files Modal */}
      <Dialog open={showUploadModal} onOpenChange={setShowUploadModal}>
        <DialogContent className="sm:max-w-lg">
          <button
            onClick={() => setShowUploadModal(false)}
            className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100"
            data-testid="button-close-upload"
          >
            <X className="h-4 w-4" />
          </button>

          <DialogHeader>
            <DialogTitle className="text-2xl">Upload Files</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="border-2 border-dashed border-muted-foreground/30 rounded-lg p-12 text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <CloudUpload className="w-8 h-8 text-primary" />
              </div>
              <p className="text-lg font-medium mb-2">Drop files here or click to upload</p>
              <p className="text-sm text-muted-foreground mb-4">
                Support for single or bulk upload. Strictly prohibit from uploading company data or other band files
              </p>
              <Button data-testid="button-browse-files">
                Browse Files
              </Button>
            </div>

            <div className="flex items-center justify-center gap-2 flex-wrap">
              <Badge variant="secondary">PDF</Badge>
              <Badge variant="secondary">JPG</Badge>
              <Badge variant="secondary">PNG</Badge>
              <Badge variant="secondary">DOC</Badge>
              <Badge variant="secondary">XLS</Badge>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowUploadModal(false)}
                data-testid="button-cancel-upload"
              >
                Cancel
              </Button>
              <Button
                className="flex-1"
                onClick={() => setShowUploadModal(false)}
                data-testid="button-upload-files"
              >
                Upload Files
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* File Viewer Modal */}
      <Dialog open={showViewerModal} onOpenChange={setShowViewerModal}>
        <DialogContent className="sm:max-w-lg">
          <button
            onClick={() => setShowViewerModal(false)}
            className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100"
            data-testid="button-close-viewer"
          >
            <X className="h-4 w-4" />
          </button>

          <DialogHeader>
            <DialogTitle className="text-2xl">File Viewer</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Preview Area */}
            <div className="border-2 border-dashed border-muted-foreground/30 rounded-lg p-12 text-center">
              <div className="mx-auto w-16 h-16 bg-red-100 rounded flex items-center justify-center mb-3">
                <File className="w-8 h-8 text-red-600" />
              </div>
              <p className="text-sm text-muted-foreground">PDF Preview</p>
            </div>

            {/* File Details */}
            <div className="bg-muted/30 rounded-lg p-4 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Name:</span>
                <span className="font-medium">@name.pdf</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Class:</span>
                <span className="font-medium">Giải Tích 1</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Uploaded:</span>
                <span className="font-medium">Sep 15, 2025 by @name</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Size:</span>
                <span className="font-medium">1.2 MB</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Type:</span>
                <span className="font-medium">PDF</span>
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea
                placeholder="Optional note about this file..."
                value={fileNotes}
                onChange={(e) => setFileNotes(e.target.value)}
                className="min-h-24"
                data-testid="textarea-file-notes"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                variant="default"
                className="flex-1 gap-2"
                onClick={handleCopyLink}
                data-testid="button-copy-link"
              >
                <Link2 className="w-4 h-4" />
                Copy Link
              </Button>
              <Button
                variant="outline"
                className="gap-2"
                onClick={handleDownload}
                data-testid="button-download-file"
              >
                <Download className="w-4 h-4" />
                Download
              </Button>
              <Button
                variant="outline"
                className="gap-2 text-destructive hover:text-destructive"
                onClick={handleDeleteFile}
                data-testid="button-delete-file"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* New Folder Modal */}
      <Dialog open={showFolderModal} onOpenChange={setShowFolderModal}>
        <DialogContent className="sm:max-w-sm">
          <button
            onClick={() => setShowFolderModal(false)}
            className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100"
            data-testid="button-close-folder"
          >
            <X className="h-4 w-4" />
          </button>

          <DialogHeader className="flex flex-row items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded flex items-center justify-center">
              <Folder className="w-5 h-5 text-primary" />
            </div>
            <DialogTitle className="text-xl">New Folder</DialogTitle>
          </DialogHeader>

          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              console.log('Creating folder:', folderName);
              setShowFolderModal(false);
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="folderName">Folder Name</Label>
              <div className="relative">
                <Input
                  id="folderName"
                  value={folderName}
                  onChange={(e) => setFolderName(e.target.value)}
                  data-testid="input-folder-name"
                  className="pr-10"
                />
                <Folder className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Location</Label>
              <div className="flex items-center gap-2 p-3 bg-muted/30 rounded-lg text-sm">
                <Folder className="w-4 h-4 text-muted-foreground" />
                <span>Desktop</span>
                <span className="text-muted-foreground">&gt;</span>
                <span>Documents</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setShowFolderModal(false)}
                data-testid="button-cancel-folder"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1" data-testid="button-create-folder">
                Create Folder
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}

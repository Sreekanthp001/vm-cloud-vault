import { UploadCloud, File, Image as ImageIcon, ShieldCheck, HardDrive } from "lucide-react";

export default function CloudVault() {
  const files = [
    { name: "Client-Proposal.pdf", size: "2.4 MB", type: "PDF" },
    { name: "Agency-Logo-Final.png", size: "1.1 MB", type: "Image" },
    { name: "Infrastructure-Diagram.svg", size: "850 KB", type: "Vector" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 p-8 font-sans text-zinc-900 dark:text-zinc-100">
      <header className="max-w-5xl mx-auto mb-12 flex justify-between items-end border-b pb-6 border-zinc-200 dark:border-zinc-800">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-teal-600">VENTUREMOND</h1>
          <p className="text-zinc-500 text-sm mt-1 flex items-center gap-2">
            <ShieldCheck size={14} /> Cloud Vault & Asset Manager
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-zinc-400 uppercase tracking-widest">Storage Status</p>
          <p className="font-mono text-sm">1.2GB / 50GB Used</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Section */}
        <div className="lg:col-span-1 space-y-6">
          <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-teal-500 transition-colors cursor-pointer bg-zinc-50 dark:bg-zinc-900/50">
            <UploadCloud size={48} className="text-zinc-400 mb-4" />
            <p className="font-medium">Drop assets here</p>
            <p className="text-xs text-zinc-500 mt-1">Upload to Secure Cloud Storage</p>
          </div>
          
          <div className="bg-teal-50 dark:bg-teal-900/10 p-4 rounded-xl border border-teal-100 dark:border-teal-900/30">
            <h4 className="text-teal-700 dark:text-teal-400 text-sm font-semibold flex items-center gap-2">
              <HardDrive size={16} /> Solution Arch Note
            </h4>
            <p className="text-xs text-teal-600/80 dark:text-teal-500/80 mt-2 leading-relaxed">
              This system uses AWS S3 buckets for object storage with AES-256 encryption.
            </p>
          </div>
        </div>

        {/* Files Section */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-semibold text-lg">Recent Agency Assets</h3>
          <div className="grid gap-3">
            {files.map((file, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-4">
                  {file.type === "Image" ? <ImageIcon className="text-blue-500" /> : <File className="text-orange-500" />}
                  <div>
                    <p className="text-sm font-medium">{file.name}</p>
                    <p className="text-[10px] text-zinc-500 uppercase">{file.size} • {file.type}</p>
                  </div>
                </div>
                <button className="text-xs font-medium text-teal-600 hover:underline">Download</button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
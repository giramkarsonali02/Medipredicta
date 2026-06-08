import React, { useState } from 'react';
import { Download, FileText, FileSpreadsheet, Eye } from 'lucide-react';

const reportTemplates = [
    {
        title: 'Monthly Financial Summary',
        type: 'Excel',
        icon: FileSpreadsheet,
        color: 'text-green-600',
        bg: 'bg-green-50',
        preview: {
            heading: 'Monthly Financial Summary',
            sub: 'Finance Department Report',
            date: 'Generated: April 2026 | Period: Apr 1 – Apr 30',
            stats: [
                { label: 'Total Revenue', value: '₹12,40,000' },
                { label: 'Total Expenses', value: '₹8,90,000' },
            ],
        },
    },
    {
        title: 'Patient Admission Stats',
        type: 'PDF',
        icon: FileText,
        color: 'text-red-500',
        bg: 'bg-red-50',
        preview: {
            heading: 'Patient Admission Statistics Report',
            sub: 'Hospital Administration',
            date: 'Generated: April 16, 2026 | Date Range: Apr 1 – Apr 16',
            stats: [
                { label: 'Total Admissions', value: '3,482' },
                { label: 'Critical Cases', value: '142' },
            ],
        },
    },
    {
        title: 'Doctor Performance Rating',
        type: 'PDF',
        icon: FileText,
        color: 'text-blue-500',
        bg: 'bg-blue-50',
        preview: {
            heading: 'Doctor Performance Rating',
            sub: 'HR & Quality Department',
            date: 'Generated: April 16, 2026 | Quarter: Q1 2026',
            stats: [
                { label: 'Avg. Rating', value: '4.7 / 5' },
                { label: 'Total Reviews', value: '1,084' },
            ],
        },
    },
    {
        title: 'Inventory Utilization',
        type: 'Excel',
        icon: FileSpreadsheet,
        color: 'text-green-600',
        bg: 'bg-green-50',
        preview: {
            heading: 'Inventory Utilization Report',
            sub: 'Pharmacy & Stores',
            date: 'Generated: April 16, 2026 | Period: Mar – Apr 2026',
            stats: [
                { label: 'Items Tracked', value: '2,310' },
                { label: 'Low Stock Alerts', value: '38' },
            ],
        },
    },
];

const Reports = () => {
    const [selected, setSelected] = useState(reportTemplates[1]);

    const handleDownload = () => {
        const { preview, type, title } = selected;
        const filename = `${title.replace(/\s+/g, '_')}.${type === 'PDF' ? 'pdf' : 'xlsx'}`;

        // Build a printable HTML page as content
        const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <title>${title}</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
    h1 { color: #0f3460; margin-bottom: 4px; }
    h2 { color: #555; font-size: 16px; margin: 0 0 8px; }
    p.date { color: #888; font-size: 12px; border-bottom: 2px solid #eee; padding-bottom: 16px; }
    .stats { display: flex; gap: 40px; margin: 24px 0; }
    .stat { }
    .stat-label { font-size: 12px; text-transform: uppercase; color: #888; border-bottom: 1px solid #eee; padding-bottom: 4px; margin-bottom: 6px; }
    .stat-value { font-size: 32px; font-weight: bold; }
    .rows div { background: #f5f5f5; padding: 10px 14px; border-radius: 6px; margin-bottom: 8px; }
    .footer { margin-top: 60px; font-size: 11px; color: #aaa; text-align: right; }
  </style>
</head>
<body>
  <h1>Medipredicta Hospital</h1>
  <h2>${preview.heading}</h2>
  <p class="date">${preview.date}</p>
  <div class="stats">
    ${preview.stats.map(s => `<div class="stat"><div class="stat-label">${s.label}</div><div class="stat-value">${s.value}</div></div>`).join('')}
  </div>
  <div class="rows">
    <div>Department-wise breakdown data would appear here.</div>
    <div>Monthly trend analysis row 2.</div>
    <div>Comparative data row 3.</div>
    <div>Summary insights row 4.</div>
  </div>
  <div class="footer">Page 1 of 12 &nbsp;|&nbsp; Confidential – Medipredicta Hospital</div>
</body>
</html>`;

        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);

        // Open in new tab so user can print-to-PDF or view
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Generated Reports</h1>
                    <p className="text-sm text-gray-500">Download and preview medical &amp; administrative reports.</p>
                </div>
                <button className="bg-[--color-primary] hover:bg-blue-900 text-white px-4 py-2 rounded-xl text-sm font-medium transition shadow-lg shadow-blue-900/20">
                    Create Custom Report
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Available Reports Templates */}
                <div className="lg:col-span-1 space-y-4">
                    <h3 className="font-bold text-gray-800 mb-4">Quick Templates</h3>
                    {reportTemplates.map((report, idx) => (
                        <div
                            key={idx}
                            onClick={() => setSelected(report)}
                            className={`bg-white p-4 rounded-xl shadow-sm border flex items-center justify-between group cursor-pointer transition-all ${
                                selected.title === report.title
                                    ? 'border-[--color-primary] shadow-md ring-1 ring-[--color-primary]/20'
                                    : 'border-gray-100 hover:border-[--color-primary]'
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`p-2.5 rounded-lg ${report.bg} ${report.color}`}>
                                    <report.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm text-gray-800 group-hover:text-[--color-primary] transition-colors line-clamp-1">{report.title}</h4>
                                    <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">Format: {report.type}</p>
                                </div>
                            </div>
                            <Download
                                onClick={(e) => { e.stopPropagation(); setSelected(report); setTimeout(handleDownload, 100); }}
                                className="w-4 h-4 text-gray-300 group-hover:text-[--color-primary] transition-colors cursor-pointer"
                            />
                        </div>
                    ))}
                </div>

                {/* Report Preview Panel */}
                <div className="lg:col-span-2 bg-gray-100 p-2 sm:p-4 rounded-2xl border border-gray-200 flex flex-col h-[600px]">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-4 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            {selected.type === 'PDF'
                                ? <FileText className="text-red-500" />
                                : <FileSpreadsheet className="text-green-600" />
                            }
                            <span className="font-bold text-gray-800">
                                {selected.title.replace(/\s+/g, '_')}.{selected.type === 'PDF' ? 'pdf' : 'xlsx'}
                            </span>
                        </div>
                        <div className="flex gap-2">
                            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600 transition" title="Preview Mode">
                                <Eye className="w-4 h-4" />
                            </button>
                            <button
                                onClick={handleDownload}
                                className="flex items-center gap-2 bg-[--color-primary] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-900 transition"
                            >
                                <Download className="w-4 h-4" /> Download {selected.type}
                            </button>
                        </div>
                    </div>

                    {/* Report Preview */}
                    <div className="bg-white flex-1 rounded-xl shadow-inner border border-gray-200 overflow-auto flex flex-col items-center py-10 px-8 relative">
                        <div className="w-full max-w-lg space-y-8">
                            {/* Header */}
                            <div className="text-center border-b-2 border-gray-100 pb-6 mb-8">
                                <h2 className="text-2xl font-black tracking-wider text-[--color-primary] mb-2 uppercase">Medipredicta Hospital</h2>
                                <h3 className="text-lg font-bold text-gray-600">{selected.preview.heading}</h3>
                                <p className="text-xs text-gray-400 mt-1">{selected.preview.sub}</p>
                                <p className="text-xs text-gray-400 mt-1">{selected.preview.date}</p>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 gap-8 mb-8">
                                {selected.preview.stats.map((s, i) => (
                                    <div key={i}>
                                        <h4 className="text-sm font-bold uppercase text-gray-500 mb-2 border-b border-gray-100 pb-1">{s.label}</h4>
                                        <span className="text-3xl font-bold text-gray-800">{s.value}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3">
                                <div className="w-full h-8 bg-gray-100 rounded"></div>
                                <div className="w-full h-8 bg-gray-50 rounded"></div>
                                <div className="w-full h-8 bg-gray-100 rounded"></div>
                                <div className="w-3/4 h-8 bg-gray-50 rounded"></div>
                            </div>

                            <div className="w-full h-32 bg-blue-50 mt-8 rounded flex items-center justify-center text-blue-200 font-bold tracking-widest border border-blue-100">
                                [ CHART PLACEHOLDER ]
                            </div>
                        </div>
                        <div className="absolute bottom-4 right-8 text-xs text-gray-400 font-mono">Page 1 of 12</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;

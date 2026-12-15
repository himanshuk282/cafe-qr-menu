import { ArrowLeft, Printer } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useState } from 'react';
import { CAFE_CONFIG } from '../data/menuData';

export function QrGenerator({ onBack }: { onBack: () => void }) {
  const [tableCount, setTableCount] = useState(8);
  const baseUrl = window.location.origin;

  return (
    <div className="min-h-screen bg-stone-50 p-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Menu
          </button>

          <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-stone-700">
              Tables:
              <input
                type="number"
                min={1}
                max={50}
                value={tableCount}
                onChange={(e) => setTableCount(Math.max(1, Number(e.target.value)))}
                className="ml-2 w-16 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-sm"
              />
            </label>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-800"
            >
              <Printer className="h-4 w-4" /> Print QR Cards
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
          {Array.from({ length: tableCount }, (_, i) => i + 1).map((tableNum) => {
            const url = `${baseUrl}/?table=${tableNum}`;
            return (
              <div
                key={tableNum}
                className="flex flex-col items-center rounded-2xl border border-stone-200 bg-white p-5 text-center shadow-xs"
              >
                <p className="text-xs font-bold tracking-widest text-amber-700 uppercase">
                  {CAFE_CONFIG.name}
                </p>
                <p className="mt-0.5 text-lg font-bold text-stone-900">Table {tableNum}</p>
                <div className="my-4 rounded-xl border border-stone-100 p-3">
                  <QRCodeSVG value={url} size={132} level="M" />
                </div>
                <p className="text-xs font-medium text-stone-600">Scan to view menu</p>
                <p className="mt-1 text-[10px] break-all text-stone-400">{url}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
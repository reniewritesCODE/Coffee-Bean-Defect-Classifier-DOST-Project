'use client'

import { Info } from 'lucide-react'

const batchData = [
  { id: 'KEN-AA-001', beans: '2,400 lbs', defect: 'Bean Damage', count: '245', status: 'Passed' },
  { id: 'ARA-BLD-042', beans: '1,850 lbs', defect: 'Discoloration', count: '128', status: 'Rejected' },
  { id: 'ETH-YIR-056', beans: '2,100 lbs', defect: 'Broken', count: '156', status: 'Passed' },
  { id: 'BRA-SAN-073', beans: '1,650 lbs', defect: 'Mold', count: '89', status: 'Passed' },
]

export function BatchesTable() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-semibold text-gray-900">Recent Batches</h3>
        <button className="p-1 hover:bg-gray-100 rounded text-gray-400 transition-colors">
          <Info className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* Highlight Box */}
        <div className="col-span-1 bg-gradient-to-br from-[#F5E9DD] to-white rounded-lg p-4 border border-[#E4C9A7]">
          <p className="text-xs text-gray-600 mb-2">Current Batch</p>
          <p className="text-xl font-bold text-gray-900 mb-3">Batch #X45</p>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs text-gray-600">Quality Score</p>
              <p className="text-lg font-bold text-[#3E1E04]">94.2%</p>
            </div>
            <div className="flex items-end gap-0.5">
              <div className="w-1.5 h-3 bg-[#3E1E04] rounded-sm"></div>
              <div className="w-1.5 h-5 bg-[#3E1E04] rounded-sm"></div>
              <div className="w-1.5 h-4 bg-[#3E1E04] rounded-sm"></div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="col-span-2">
          <div className="space-y-2">
            <div className="grid grid-cols-5 gap-3 px-3 py-2 text-xs font-semibold text-gray-600">
              <div>Batch ID</div>
              <div>Total Beans</div>
              <div>Major Defect</div>
              <div>Defect Count</div>
              <div>Status</div>
            </div>
            {batchData.map((row, idx) => (
              <div key={idx} className="grid grid-cols-5 gap-3 px-3 py-2.5 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="text-xs font-medium text-gray-900">{row.id}</div>
                <div className="text-xs text-gray-600">{row.beans}</div>
                <div className="text-xs text-gray-600">{row.defect}</div>
                <div className="text-xs font-medium text-gray-900">{row.count}</div>
                <div className="flex items-center">
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    row.status === 'Passed'
                      ? 'bg-[#F5E9DD] text-[#3E1E04]'
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {row.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a href="#" className="text-xs text-gray-600 hover:text-gray-900 inline-flex items-center gap-1 font-medium">
        See Details <span>→</span>
      </a>
    </div>
  )
}

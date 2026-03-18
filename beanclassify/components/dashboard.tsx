'use client'

import { Filter, Plus, Info, TrendingUp, ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MetricCard } from '@/components/metric-card'
import { TrendChart } from '@/components/trend-chart'
import { AccuracyGauge } from '@/components/accuracy-gauge'
import { HeatmapCard } from '@/components/heatmap-card'
import { BatchesTable } from '@/components/batches-table'

export function Dashboard() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="p-5 space-y-8">
        {/* Page Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Quality Dashboard</h1>
            <p className="text-gray-500 mt-1">Track your coffee bean classification batches and defect metrics.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2 rounded-lg">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
            <Button className="bg-[#965015] hover:bg-[#965015]/90 text-white gap-2 rounded-lg">
              <Plus className="w-4 h-4" />
              Add Widget
            </Button>
          </div>  
        </div>

        {/* Row 1: Three Metric Cards */}
        <div className="grid grid-cols-3 gap-6">
          <MetricCard
            title="Beans Scanned Overview"
            value="43,630"
            subtitle="This Month"
            info
            showDetails
          >
            <div className="mt-4 flex items-end justify-end gap-1 h-10">
              <div className="w-2 h-4 bg-[#965015] rounded-sm"></div>
              <div className="w-2 h-6 bg-[#965015] rounded-sm"></div>
              <div className="w-2 h-5 bg-[#965015] rounded-sm"></div>
            </div>
          </MetricCard>

          <MetricCard
            title="Total Defects Found"
            value="12,064"
            subtitle="12% last month"
            subtitleColor="text-[#965015]"
            info
            showDetails
          >
            <div className="mt-4 flex items-end justify-end gap-1 h-10">
              <div className="w-1.5 h-3 bg-[#965015] rounded-sm"></div>
              <div className="w-1.5 h-5 bg-[#965015] rounded-sm"></div>
              <div className="w-1.5 h-4 bg-[#965015] rounded-sm"></div>
            </div>
          </MetricCard>

          <MetricCard
            title="Quality Pass Rate"
            value="86.4%"
            subtitle="7% last month"
            subtitleColor="text-[#965015]"
            info
            showDetails
          >
            <div className="mt-4 flex items-center justify-center">
              <div className="relative w-20 h-20">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#965015"
                    strokeWidth="8"
                    strokeDasharray="216 282"
                    transform="rotate(-90 50 50)"
                  />
                </svg>
              </div>
            </div>
          </MetricCard>
        </div>

        {/* Row 2: Defects Trend & Accuracy Gauge */}
        {/* <div className="grid grid-cols-[1fr_0.6fr] gap-6">
          <TrendChart />
          <AccuracyGauge />
        </div> */}  

        {/* Row 3: Heatmap & Batches Table */}
        {/* <div className="grid grid-cols-[1fr_1fr] gap-6">
          <HeatmapCard />
          <BatchesTable />
        </div> */}
      </div>
    </div>
  )
}

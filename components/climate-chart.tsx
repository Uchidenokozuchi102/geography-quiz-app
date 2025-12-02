"use client"

import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface ClimateData {
  name: string
  temp: number
  rain: number
}

interface ClimateChartProps {
  data: ClimateData[]
}

export default function ClimateChart({ data }: ClimateChartProps) {
  return (
    <div className="w-full h-full glass rounded-lg px-1 py-2 border border-border/50">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(6, 182, 212, 0.1)" />
          <XAxis
            dataKey="name"
            stroke="#94a3b8"
            tick={{ fill: "#94a3b8", fontSize: 12 }}
            label={{ value: "月", position: "insideBottom", offset: -5, fill: "#94a3b8" }}
          />
          <YAxis
            yAxisId="left"
            stroke="#06b6d4"
            tick={{ fill: "#06b6d4", fontSize: 12 }}
            width={40}
            domain={[0, 600]}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            stroke="#f97316"
            tick={{ fill: "#f97316", fontSize: 12 }}
            width={30}
            domain={[-20, 40]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15, 23, 42, 0.95)",
              border: "1px solid rgba(6, 182, 212, 0.3)",
              borderRadius: "8px",
              color: "#e2e8f0",
            }}
            labelStyle={{ color: "#06b6d4" }}
          />
          <Legend wrapperStyle={{ paddingTop: "10px" }} iconType="circle" />
          <Bar yAxisId="left" dataKey="rain" fill="rgba(6, 182, 212, 0.6)" name="降水量 (mm)" radius={[4, 4, 0, 0]} />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="temp"
            stroke="#f97316"
            strokeWidth={3}
            dot={{ fill: "#f97316", r: 5, strokeWidth: 2, stroke: "#fff" }}
            name="気温 (℃)"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}

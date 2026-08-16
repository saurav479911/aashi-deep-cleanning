import pool from "@/lib/db/mysql";
import React from "react";
import { MessageSquare } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ViewMessagesPage() {
  const [rows] = await pool.execute(
    "SELECT * FROM contact_messages ORDER BY id DESC"
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
          <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
            <MessageSquare className="h-6 w-6" />
          </div>
          Contact Form Messages
        </h2>
        <span className="text-sm font-medium text-slate-500 bg-slate-200 px-3 py-1 rounded-full">
          {(rows as any[]).length} Total
        </span>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Service</th>
                <th className="px-6 py-4 min-w-62.5">Message</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {(rows as any[]).map((row) => (
                <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">#{row.id}</td>
                  <td className="px-6 py-4">{row.name}</td>
                  <td className="px-6 py-4">
                    <a href={`tel:${row.phone}`} className="text-blue-600 hover:underline">{row.phone}</a>
                  </td>
                  <td className="px-6 py-4">
                    {row.email ? (
                      <a href={`mailto:${row.email}`} className="text-blue-600 hover:underline">{row.email}</a>
                    ) : (
                      <span className="text-slate-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 font-medium">{row.service}</td>
                  <td className="px-6 py-4 whitespace-normal max-w-xs wrap-break-word text-slate-600 text-sm">
                    {row.message || <span className="text-slate-400 italic">No message provided</span>}
                  </td>
                  <td className="px-6 py-4 text-slate-500">{new Date(row.created_at).toLocaleString()}</td>
                </tr>
              ))}
              {(rows as any[]).length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                    No messages found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

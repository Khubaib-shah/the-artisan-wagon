import React from "react";
import { CheckCircle2 } from "lucide-react";
import { Table } from "@/lib/mock-data";

interface TablePickerProps {
  tables: Table[];
  selectedTableId: string;
  onSelect: (id: string) => void;
  guestCount: number;
  error?: string;
}

export const TablePicker = ({
  tables,
  selectedTableId,
  onSelect,
  guestCount,
  error,
}: TablePickerProps) => {
  if (guestCount <= 0) return null;

  const filteredTables = tables
    .filter((t) => t.capacity >= guestCount)
    .sort((a, b) => a.capacity - b.capacity);

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center justify-between">
        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary-text italic">
          Choose Your Sanctuary (Table)
        </label>
        <span className="text-[9px] font-bold text-primary uppercase tracking-widest">
          Capacity: {guestCount}p
        </span>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-4">
        {filteredTables.map((table) => {
          const isAvailable = table.isAvailable;
          const isSelected = selectedTableId === table.id;

          return (
            <button
              key={table.id}
              type="button"
              disabled={!isAvailable}
              onClick={() => onSelect(table.id)}
              className={`aspect-square flex flex-col items-center justify-center border-2 transition-all relative ${
                isSelected
                  ? "border-primary bg-primary/5"
                  : isAvailable
                    ? "border-border-gray hover:border-dark-bg/20"
                    : "border-border-gray/30 bg-neutral-bg/20 cursor-not-allowed opacity-40"
              }`}
            >
              <span
                className={`text-xs font-serif italic font-bold ${isSelected ? "text-primary" : "text-dark-text"}`}
              >
                {table.number}
              </span>
              <span className="text-[7px] font-black uppercase tracking-tighter opacity-60">
                {table.capacity}P
              </span>
              {isSelected && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-2 h-2 text-white" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {filteredTables.length === 0 && (
        <p className="text-[9px] font-black uppercase tracking-widest text-red-500">
          No tables available for this group size today.
        </p>
      )}

      {error && (
        <span className="text-[9px] text-red-500 uppercase font-black">
          {error}
        </span>
      )}
    </div>
  );
};

"use client";

import { useState } from "react";

export default function SizePicker({ sizes }) {
  const [selectedSku, setSelectedSku] = useState(null);
  const selected = sizes.find((s) => s.sku === selectedSku);

  return (
    <section className="mt-6" aria-labelledby="size-heading">
      <h2 id="size-heading" className="mb-3 text-base font-semibold">
        Select size (US)
      </h2>

      {/* 3 equal columns across the 343 px content width. Every button has the
          same fixed height, so sold-out or low-stock sizes never shift others. */}
      <div data-testid="size-grid" className="grid grid-cols-3 gap-2" role="radiogroup" aria-labelledby="size-heading">
        {sizes.map((size) => {
          const soldOut = size.stock_status === "sold_out";
          const lowStock = size.stock_status === "low_stock";
          const isSelected = size.sku === selectedSku;

          return (
            <button
              key={size.sku}
              type="button"
              data-testid={soldOut ? "size-button-sold-out" : "size-button"}
              role="radio"
              aria-checked={isSelected}
              disabled={soldOut}
              aria-label={
                soldOut
                  ? `${size.size_label}, sold out`
                  : lowStock
                    ? `${size.size_label}, only a few left`
                    : size.size_label
              }
              onClick={() => setSelectedSku(size.sku)}
              className={[
                "flex h-16 min-w-0 flex-col items-center justify-center rounded-lg border px-1 text-center",
                "select-none transition-colors",
                soldOut
                  ? "cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400 line-through"
                  : isSelected
                    ? "border-gray-900 bg-gray-900 text-white"
                    : "border-gray-300 bg-white text-gray-900 active:bg-gray-100",
              ].join(" ")}
            >
              <span className="text-[13px] leading-5 font-medium whitespace-nowrap">
                {size.size_label}
              </span>
              {lowStock && (
                <span
                  className={`text-[11px] leading-4 ${isSelected ? "text-orange-200" : "text-orange-700"}`}
                >
                  Only a few left
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected-size line: fixed height, so choosing a size doesn't move the page */}
      <p className="mt-3 h-5 text-sm text-gray-600" aria-live="polite">
        {selected ? `Selected: ${selected.size_label} · EU ${selected.size_eu}` : ""}
      </p>
    </section>
  );
}

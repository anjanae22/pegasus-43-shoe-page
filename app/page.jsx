import sizes from "../Pegasus Size and Stock Snapshot, 8 December 2026.json";
import SizePicker from "./SizePicker";

// Every row in the JSON carries the same product fields, so read them once.
const ordered = [...sizes].sort((a, b) => a.display_order - b.display_order);
const { product_name, colorway, price } = ordered[0];

function formatPrice(value) {
  return Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`;
}

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-[375px] overflow-x-clip pb-12">
      {/* 1. Product photo: fixed 300 px tall box, so nothing below moves while it loads */}
      <div className="relative h-[300px] w-full bg-gray-100">
        <img
          data-testid="main-photo"
          src="/pegasus-43.avif"
          alt={`${product_name} in ${colorway}`}
          width={375}
          height={300}
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>

      <div className="px-4">
        {/* 2. Name, colorway and price: shown once, above the sizes */}
        <section className="pt-4">
          <h1 className="text-xl leading-7 font-semibold">{product_name}</h1>
          <p className="text-sm text-gray-500">{colorway}</p>
          <p data-testid="price" className="mt-1 text-base font-bold">{formatPrice(price)}</p>
        </section>

        {/* 3. Size buttons */}
        <SizePicker sizes={ordered} />

        {/* 4. Tech copy: no data source yet */}
        <section className="mt-6">
          <h2 className="text-lg font-semibold">Tech details</h2>
          <p className="mt-2 text-[15px] leading-6 text-gray-500">
            Tech copy coming soon.
          </p>
        </section>

        {/* 5. Reviews: no data source yet */}
        <section className="mt-6">
          <div className="flex h-10 items-center justify-between border-b border-gray-200">
            <h2 className="text-lg font-semibold">Reviews</h2>
            <span className="text-sm text-gray-500">No reviews yet</span>
          </div>
        </section>
      </div>
    </main>
  );
}

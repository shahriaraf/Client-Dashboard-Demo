import React from 'react';

const products = [
  { name: 'MacBook Pro 16"', sales: 2453, revenue: '$245,300', growth: 12.5, color: 'bg-blue-500' },
  { name: 'iPhone 15 Pro', sales: 1832, revenue: '$183,200', growth: 8.2, color: 'bg-emerald-500' },
  { name: 'iPad Pro 12.9"', sales: 1247, revenue: '$124,700', growth: -2.4, color: 'bg-amber-500' },
  { name: 'AirPods Pro', sales: 986, revenue: '$49,300', growth: 15.8, color: 'bg-violet-500' },
  { name: 'Apple Watch', sales: 754, revenue: '$60,320', growth: 5.1, color: 'bg-pink-500' },
];

const TopProducts = () => {
  const maxSales = Math.max(...products.map(p => p.sales));

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Top Products</h2>
          <p className="text-sm text-slate-500 mt-1">Best performers this month</p>
        </div>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {products.map((product, index) => (
          <div key={index} className="group">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${product.color}`}></div>
                <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900">
                  {product.name}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm font-semibold text-slate-800">{product.revenue}</span>
                <span className={`text-xs font-medium ${product.growth >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                  {product.growth >= 0 ? '+' : ''}{product.growth}%
                </span>
              </div>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${product.color} rounded-full transition-all duration-500`}
                style={{ width: `${(product.sales / maxSales) * 100}%` }}
              ></div>
            </div>
            <p className="text-xs text-slate-400 mt-1">{product.sales.toLocaleString()} units sold</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopProducts;
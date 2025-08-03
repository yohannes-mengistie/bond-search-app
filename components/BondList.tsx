'use client';

import { useState } from 'react';
import BondSearchForm from './BondSearchForm';
import BondResultsTable from './BondResultsTable';

interface Bond {
  name: string;
  coupon: number;
  maturityDate: string;
  faceValue: number;
  marketPrice: number;
}

const mockBonds: Bond[] = [
  { name: 'Ethiopia Government Eurobond', coupon: 6.625, maturityDate: '2024-12-11', faceValue: 1000, marketPrice: 780.50 }, // Based on Ethiopia's Eurobond[](https://cbonds.com/bonds/99509/)
  { name: 'EEPCO Millennium Bond 5Y', coupon: 4.0, maturityDate: '2026-07-01', faceValue: 1000, marketPrice: 995.00 }, // Based on EEPCO bond, 5-year[](http://mail.ethioembassy.org.uk/news_archive/ethiopian_millenium_bond.htm)
  { name: 'EEPCO Millennium Bond 7Y', coupon: 4.5, maturityDate: '2028-07-01', faceValue: 1000, marketPrice: 1002.75 }, // Based on EEPCO bond, 7-year[](http://mail.ethioembassy.org.uk/news_archive/ethiopian_millenium_bond.htm)
  { name: 'GERD Savings Bond 2027', coupon: 5.5, maturityDate: '2027-03-15', faceValue: 1000, marketPrice: 998.20 }, // Based on GERD bond[](https://www.dbe.com.et/index.php/bond)
  { name: 'Ethiopia Treasury Bond 2025', coupon: 3.0, maturityDate: '2025-11-30', faceValue: 1000, marketPrice: 990.30 }, // Generic treasury bond
  { name: 'EEPCO Millennium Bond 10Y', coupon: 5.0, maturityDate: '2031-07-01', faceValue: 1000, marketPrice: 1010.40 }, // Based on EEPCO bond, 10-year[](http://mail.ethioembassy.org.uk/news_archive/ethiopian_millenium_bond.htm)
  { name: 'Ethiopia Infrastructure Bond 2029', coupon: 4.2, maturityDate: '2029-06-10', faceValue: 1000, marketPrice: 1005.60 }, // Fictional infrastructure bond
  { name: 'Ethiopia Development Bond 2028', coupon: 3.8, maturityDate: '2028-04-18', faceValue: 1000, marketPrice: 1000.90 }, // Fictional development bond
];

const BondList = () => {
  const [filteredBonds, setFilteredBonds] = useState<Bond[]>(mockBonds);

  const handleFilter = (filters: {
    minCoupon: string;
    maxCoupon: string;
    maturityBefore: string;
    maturityAfter: string;
  }) => {
    const filtered = mockBonds.filter((bond) => {
      const minCoupon = filters.minCoupon ? Number(filters.minCoupon) : -Infinity;
      const maxCoupon = filters.maxCoupon ? Number(filters.maxCoupon) : Infinity;
      const maturityAfter = filters.maturityAfter ? new Date(filters.maturityAfter) : new Date(0);
      const maturityBefore = filters.maturityBefore ? new Date(filters.maturityBefore) : new Date('9999-12-31');
      const bondMaturity = new Date(bond.maturityDate);

      return (
        bond.coupon >= minCoupon &&
        bond.coupon <= maxCoupon &&
        bondMaturity >= maturityAfter &&
        bondMaturity <= maturityBefore
      );
    });
    setFilteredBonds(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Bond Search</h1>
      <BondSearchForm onFilter={handleFilter} />
      <BondResultsTable bonds={filteredBonds} />
    </div>
  );
};

export default BondList;
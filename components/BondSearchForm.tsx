'use client';
import { useState } from "react";

interface BondSearchFormProps{
    onFilter:(filters:{
        minCoupon:string;
        maxCoupon:string;
        maturityBefore:string;
        maturityAfter:string;
    })=>void;
}

const BondSearchForm = ({onFilter}:BondSearchFormProps) => {
    const[minCoupon,setMinCoupon] = useState('');
    const[maxCoupon,setMaxCoupon] = useState('');
    const[maturityBefore,setMaturityBefore] = useState('');
    const[maturityAfter,setMaturityAfter] = useState('');

    const[errors,setErrors] = useState<{minCoupon?:String;maxCoupon?:string}>({});

      const validateInputs = () => {
    const newErrors: { minCoupon?: string; maxCoupon?: string } = {};
    if (minCoupon && isNaN(Number(minCoupon))) {
      newErrors.minCoupon = 'Minimum coupon must be a number';
    }
    if (maxCoupon && isNaN(Number(maxCoupon))) {
      newErrors.maxCoupon = 'Maximum coupon must be a number';
    }
    if (minCoupon && maxCoupon && Number(minCoupon) > Number(maxCoupon)) {
      newErrors.minCoupon = 'Minimum coupon cannot exceed maximum coupon';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateInputs()) {
      onFilter({ minCoupon, maxCoupon, maturityBefore, maturityAfter });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-6 max-w-2xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="minCoupon" className="block text-sm font-medium text-gray-700">
            Min Coupon (%)
          </label>
          <input
            type="text"
            id="minCoupon"
            value={minCoupon}
            onChange={(e) => setMinCoupon(e.target.value)}
            className={`mt-1 p-2 w-full border rounded-md focus:ring-blue-500 focus:border-blue-500 ${
              errors.minCoupon ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="e.g., 2.5"
          />
          {errors.minCoupon && <p className="text-red-500 text-sm mt-1">{errors.minCoupon}</p>}
        </div>
        <div>
          <label htmlFor="maxCoupon" className="block text-sm font-medium text-gray-700">
            Max Coupon (%)
          </label>
          <input
            type="text"
            id="maxCoupon"
            value={maxCoupon}
            onChange={(e) => setMaxCoupon(e.target.value)}
            className={`mt-1 p-2 w-full border rounded-md focus:ring-blue-500 focus:border-blue-500 ${
              errors.maxCoupon ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="e.g., 5.0"
          />
          {errors.maxCoupon && <p className="text-red-500 text-sm mt-1">{errors.maxCoupon}</p>}
        </div>
        <div>
          <label htmlFor="maturityAfter" className="block text-sm font-medium text-gray-700">
            Maturity After
          </label>
          <input
            type="date"
            id="maturityAfter"
            value={maturityAfter}
            onChange={(e) => setMaturityAfter(e.target.value)}
            className="mt-1 p-2 w-full border rounded-md focus:ring-blue-500 focus:border-blue-500 border-gray-300"
          />
        </div>
        <div>
          <label htmlFor="maturityBefore" className="block text-sm font-medium text-gray-700">
            Maturity Before
          </label>
          <input
            type="date"
            id="maturityBefore"
            value={maturityBefore}
            onChange={(e) => setMaturityBefore(e.target.value)}
            className="mt-1 p-2 w-full border rounded-md focus:ring-blue-500 focus:border-blue-500 border-gray-300"
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-4 w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
      >
        Filter Bonds
      </button>
    </form>
  );
};

export default BondSearchForm;


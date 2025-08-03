'use client';

interface Bond {
  name: string;
  coupon: number;
  maturityDate: string;
  faceValue: number;
  marketPrice: number;
}

interface BondResultsTableProps {
  bonds: Bond[];
}

const BondResultsTable = ({ bonds }: BondResultsTableProps) => {
  return (
    <div className="mt-6 max-w-4xl mx-auto">
      {bonds.length > 0 ? (
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <div className="grid grid-cols-5 gap-4 p-4 font-bold text-gray-800 bg-gray-100">
            <div>Issuer</div>
            <div>Coupon (%)</div>
            <div>Maturity Date</div>
            <div>Face Value</div>
            <div>Market Price</div>
          </div>
          {bonds.map((bond) => (
            <div key={bond.name} className="grid grid-cols-5 gap-4 p-4 border-b hover:bg-gray-50">
              <div>{bond.name}</div>
              <div>{bond.coupon.toFixed(2)}</div>
              <div>{new Date(bond.maturityDate).toLocaleDateString()}</div>
              <div>${bond.faceValue.toFixed(2)}</div>
              <div>${bond.marketPrice.toFixed(2)}</div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600 text-center">No bonds match the selected filters.</p>
      )}
    </div>
  );
};

export default BondResultsTable;
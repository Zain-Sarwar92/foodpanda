import React from "react";

export default function Table({ columns, data }) {
  const isImageUrl = (val) => {
    if (typeof val !== "string") return false;
    return /\.(jpeg|jpg|png|gif|webp)$/i.test(val);
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg shadow">
        <thead className="bg-pink-600 text-white">
          <tr>
            {columns.map((col, i) => (
              <th key={i} className="py-2 px-4 text-left">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-b hover:bg-gray-50">
              {Object.values(row).map((val, j) => (
                <td key={j} className="py-2 px-4">
                  {isImageUrl(val) ? (
                    <img
                      src={`http://localhost:3001/uploads/${val}`}
                      alt="Product"
                      className="h-12 w-12 object-cover rounded"
                    />
                  ) : Array.isArray(val) ? (
                    // If multiple images, show first one + count
                    <div className="flex items-center space-x-2">
                      {val.length > 0 && isImageUrl(val[0]) && (
                        <img
                          src={val[0]}
                          alt="Product"
                          className="h-12 w-12 object-cover rounded"
                        />
                      )}
                      {val.length > 1 && (
                        <span className="text-sm text-gray-500">
                          +{val.length - 1} more
                        </span>
                      )}
                    </div>
                  ) : (
                    val
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

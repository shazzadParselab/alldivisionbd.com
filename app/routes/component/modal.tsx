import { useState } from "react";

export default function BillingModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="w-full max-w-lg p-6 mx-4 bg-white border border-gray-300 rounded-2xl shadow-xl relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              aria-label="Close modal"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <h2 className="text-xl font-semibold text-center text-gray-800 mb-6">Create Division</h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="division" className="block text-sm font-medium text-gray-700">Division Name</label>
                <input
                  id="division"
                  name="division"
                  type="text"
                  placeholder="e.g. Dhaka"
                  className="mt-1 w-full h-10 px-3 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Division Title</label>
                <input
                  type="text"
                  placeholder="e.g. Capital Division"
                  className="mt-1 w-full h-10 px-3 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  rows={4}
                  placeholder="Write a short description..."
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                className="bg-indigo-700 hover:bg-indigo-600 text-white px-6 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                Submit
              </button>
              <button
                onClick={() => setOpen(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="w-full flex justify-center py-12">
        <button
          onClick={() => setOpen(true)}
          className="bg-indigo-700 hover:bg-indigo-600 text-white text-sm px-6 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-700"
        >
          Open Modal
        </button>
      </div>
    </>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

interface Employee {
  id: number;
  name: string;
  city: string;
  salary: number;
}

const ROW_HEIGHT = 50;
const BUFFER = 5;

const List: React.FC = () => {
  const [data, setData] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [startIndex, setStartIndex] = useState(0);
  const [endIndex, setEndIndex] = useState(20);
  const [dummy, setDummy] = useState(0); // Intentional bug: causes re-renders on scroll
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://backend.jotish.in/backend_dev/gettabledata.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ username: 'test', password: '123456' }),
        });
        const result = await response.json();
        console.log('API Response:', result); // Debug log
        let dataToSet: Employee[] = [];
        if (Array.isArray(result)) {
          dataToSet = result;
        } else if (result && Array.isArray(result.data)) {
          dataToSet = result.data;
        } else {
          // Fallback mock data for demonstration
          dataToSet = [
            { id: 1, name: 'John Doe', city: 'New York', salary: 75000 },
            { id: 2, name: 'Jane Smith', city: 'Los Angeles', salary: 80000 },
            { id: 3, name: 'Bob Johnson', city: 'Chicago', salary: 70000 },
            { id: 4, name: 'Alice Brown', city: 'Houston', salary: 65000 },
            { id: 5, name: 'Charlie Wilson', city: 'Phoenix', salary: 60000 },
          ];
        }
        setData(dataToSet);
      } catch (error) {
        console.error('Error fetching data:', error);
        setData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleScroll = () => {
    if (containerRef.current && Array.isArray(data)) {
      const scrollTop = containerRef.current.scrollTop;
      const newStartIndex = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - BUFFER);
      const newEndIndex = Math.min(data.length, newStartIndex + Math.ceil(containerRef.current.clientHeight / ROW_HEIGHT) + BUFFER);
      setStartIndex(newStartIndex);
      setEndIndex(newEndIndex);
      setDummy(dummy + 1); // Intentional bug: causes unnecessary re-renders on every scroll
    }
  };

  const visibleData = data.slice(startIndex, endIndex);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!Array.isArray(data)) {
    return <div className="flex justify-center items-center h-screen">Error: Invalid data format</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Employee Directory</h1>
        <p className="text-gray-600">Manage and view employee information</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header Section */}
        <div className="px-6 py-5 bg-gradient-to-r from-blue-500 to-purple-600">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white mb-1">Employee List</h2>
              <p className="text-blue-100 text-sm">Click on any employee to view details</p>
            </div>
            <div className="text-white">
              <span className="text-2xl">👥</span>
            </div>
          </div>
        </div>

        {/* Column Headers */}
        <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
          <div className="grid grid-cols-5 gap-4 text-sm font-medium text-gray-700">
            <div>ID</div>
            <div>Name</div>
            <div>City</div>
            <div>Salary</div>
            <div className="text-center">Action</div>
          </div>
        </div>

        {/* Scrollable List Container */}
        <div
          ref={containerRef}
          className="max-h-96 overflow-auto bg-gray-50"
          onScroll={handleScroll}
        >
          <div style={{ height: data.length * ROW_HEIGHT }}>
            <div style={{ transform: `translateY(${startIndex * ROW_HEIGHT}px)` }}>
              {visibleData.map((employee, index) => (
                <div
                  key={employee.id}
                  className="employee-row group cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-[1.01]"
                  style={{ height: ROW_HEIGHT }}
                  onClick={() => navigate(`/details/${employee.id}`)}
                >
                  <div className="grid grid-cols-5 gap-4 items-center px-6 py-3 border-b border-gray-100 bg-white hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center employee-avatar">
                        <span className="text-xs font-bold text-blue-600">#{employee.id}</span>
                      </div>
                      <span className="font-medium text-gray-900">{employee.id}</span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center employee-avatar">
                        <span className="text-sm font-semibold text-purple-600">
                          {employee.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </span>
                      </div>
                      <span className="text-gray-700 font-medium">{employee.name}</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 status-badge">
                        📍 {employee.city}
                      </span>
                    </div>

                    <div className="flex items-center">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800 status-badge">
                        💰 ${employee.salary.toLocaleString()}
                      </span>
                    </div>

                    <div className="flex justify-center">
                      <button className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200 action-button">
                        <span className="mr-1">👁️</span>
                        View
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer with Statistics */}
        <div className="px-6 py-4 bg-gray-100 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="text-sm text-gray-600">
                <span className="font-medium text-gray-900">{Math.min(endIndex, data.length)}</span> of{' '}
                <span className="font-medium text-gray-900">{data.length}</span> employees shown
              </div>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-600">Active</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-600">Clickable</span>
                </div>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              Virtualized for performance
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default List;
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
        <div className="px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600">
          <h2 className="text-xl font-semibold text-white">Employee List</h2>
          <p className="text-blue-100 text-sm">Click on any employee to view details</p>
        </div>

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
                  className="employee-row flex items-center border-b border-gray-200 cursor-pointer p-4 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50"
                  style={{ height: ROW_HEIGHT }}
                  onClick={() => navigate(`/details/${employee.id}`)}
                >
                  <div className="flex-1 font-medium text-gray-900">{employee.id}</div>
                  <div className="flex-1 text-gray-700">{employee.name}</div>
                  <div className="flex-1 text-gray-600">{employee.city}</div>
                  <div className="flex-1 font-semibold text-green-600">${employee.salary.toLocaleString()}</div>
                  <div className="ml-4 text-gray-400">
                    <span className="text-lg">👁️</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-gray-100 border-t">
          <p className="text-sm text-gray-600">
            Showing {Math.min(endIndex, data.length)} of {data.length} employees
          </p>
        </div>
      </div>
    </div>
  );
};

export default List;
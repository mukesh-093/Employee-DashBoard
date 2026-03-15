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
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Employee List</h1>
      <div
        ref={containerRef}
        className="border border-gray-300 h-96 overflow-auto"
        onScroll={handleScroll}
      >
        <div style={{ height: data.length * ROW_HEIGHT }}>
          <div style={{ transform: `translateY(${startIndex * ROW_HEIGHT}px)` }}>
            {visibleData.map((employee, index) => (
              <div
                key={employee.id}
                className="employee-row flex border-b border-gray-200 cursor-pointer p-2"
                style={{ height: ROW_HEIGHT }}
                onClick={() => navigate(`/details/${employee.id}`)}
              >
                <div className="flex-1 p-2">{employee.id}</div>
                <div className="flex-1 p-2">{employee.name}</div>
                <div className="flex-1 p-2">{employee.city}</div>
                <div className="flex-1 p-2">{employee.salary}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default List;
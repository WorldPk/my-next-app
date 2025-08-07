import { useEffect, useState } from 'react';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/employees')
      .then(res => res.json())
      .then(data => {
        console.log('API data:', data);
        if (Array.isArray(data)) {
          setEmployees(data);
        } else if (data.employees && Array.isArray(data.employees)) {
          setEmployees(data.employees);
        } else {
          setEmployees([]);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1>รายชื่อพนักงาน</h1>
      {employees.length > 0 ? (
        <ul>
          {employees.map(e => (
      
            <li  key={e.id}>{e.name} - {e.position} - {e.email}</li>
          ))}
        </ul>
      ) : (
        <p>ไม่มีข้อมูลพนักงาน</p>
      )}
    </div>
  );
}

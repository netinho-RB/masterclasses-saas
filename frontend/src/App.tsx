import { useState } from 'react';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { ProfessorDashboard } from './components/views/ProfessorDashboard';
import { StudentDashboard } from './components/views/StudentDashboard';

function App() {
  const [userRole, setUserRole] = useState<'STUDENT' | 'PROFESSOR'>('STUDENT');

  return (
    <div className="dark">
      <DashboardLayout userRole={userRole} setUserRole={setUserRole}>
        {userRole === 'PROFESSOR' ? <ProfessorDashboard /> : <StudentDashboard />}
      </DashboardLayout>
    </div>
  );
}

export default App;

import React, { useState } from 'react';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import * as service from './services/studentService';

export default function App() {
  const [students, setStudents] = useState([]);
  const [mode, setMode] = useState('list'); // 'list' | 'add' | 'edit' | 'view'
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState('');

  async function loadStudents() {
    try {
      const data = await service.getAllStudents();
      setStudents(data);
      setMessage(`Loaded ${data.length} students.`);
    } catch (e) {
      setMessage('Failed to load students: ' + e.message);
    }
  }

  function onAdd() {
    setSelected(null);
    setMode('add');
  }

  function onEdit(student) {
    setSelected(student);
    setMode('edit');
  }

  function onView(id) {
    const s = students.find(x => x.id === id);
    setSelected(s || null);
    setMode('view');
  }

  async function onDelete(id) {
    if (!confirm('Delete student with id ' + id + '?')) return;
    try {
      await service.deleteStudent(id);
      setStudents(students.filter(s => s.id !== id));
      setMessage('Deleted student ' + id);
    } catch (e) {
      setMessage('Delete failed: ' + e.message);
    }
  }

  async function onSave(student, modeType) {
    try {
      if (modeType === 'add') {
        const added = await service.addStudent(student);
        setStudents([ ...students, added ]);
        setMessage('Student added.');
      } else {
        const updated = await service.updateStudent(student.id, student);
        setStudents(students.map(s => s.id === updated.id ? updated : s));
        setMessage('Student updated.');
      }
      setMode('list');
    } catch (e) {
      setMessage('Save failed: ' + e.message);
    }
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Student Result Management System</h1>
        <div>
          <button onClick={loadStudents}>Load Students</button>
          <button onClick={onAdd} style={{marginLeft:8}}>Add Student</button>
        </div>
      </div>

      {message && <div className="message">{message}</div>}

      {mode === 'list' && (
        <StudentList
          students={students}
          onEdit={onEdit}
          onDelete={onDelete}
          onView={onView}
        />
      )}

      {(mode === 'add' || mode === 'edit' || mode === 'view') && (
        <StudentForm
          mode={mode}
          student={selected}
          onCancel={() => setMode('list')}
          onSave={onSave}
        />
      )}

    </div>
  );
}

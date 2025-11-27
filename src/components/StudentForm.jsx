import React, { useState, useEffect } from 'react';

export default function StudentForm({ mode, student, onCancel, onSave }) {
  const isView = mode === 'view';
  const [form, setForm] = useState({
    id: student?.id || '',
    name: student?.name || '',
    section: student?.section || '',
    marks: student?.marks || 0,
    grade: student?.grade || ''
  });

  useEffect(() => {
    setForm({
      id: student?.id || '',
      name: student?.name || '',
      section: student?.section || '',
      marks: student?.marks || 0,
      grade: student?.grade || ''
    });
  }, [student]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === 'marks' ? Number(value) : value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (mode === 'add') {
      // Let JSON Server assign id if not provided
      const { id, ...payload } = form;
      onSave(payload, 'add');
    } else if (mode === 'edit') {
      onSave(form, 'edit');
    } else {
      onCancel();
    }
  }

  return (
    <div className="card">
      <h3>{mode === 'add' ? 'Add Student' : mode === 'edit' ? 'Edit Student' : 'View Student'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col">
            <label>Name</label>
            <input name="name" value={form.name} onChange={handleChange} required disabled={isView} />
          </div>
          <div className="col">
            <label>Section</label>
            <input name="section" value={form.section} onChange={handleChange} required disabled={isView} />
          </div>
        </div>

        <div className="row" style={{marginTop:10}}>
          <div className="col">
            <label>Marks</label>
            <input name="marks" type="number" value={form.marks} onChange={handleChange} required disabled={isView} />
          </div>
          <div className="col">
            <label>Grade</label>
            <input name="grade" value={form.grade} onChange={handleChange} required disabled={isView} />
          </div>
        </div>

        <div style={{marginTop:12}}>
          {!isView && <button type="submit">Save</button>}
          <button type="button" onClick={onCancel} style={{marginLeft:8}}>{isView ? 'Back' : 'Cancel'}</button>
        </div>
      </form>
    </div>
  );
}

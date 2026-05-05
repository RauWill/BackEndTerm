import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  getUnits, createUnit, updateUnit, deleteUnit,
  getLessons, createLesson, updateLesson, deleteLesson,
} from '../../../services/curriculum.api';
import { SkeletonCard } from '../../../components/ui/SkeletonLoader';
import EmptyState from '../../../components/ui/EmptyState';
import Modal from '../../../components/ui/Modal';
import { DIFFICULTY_COLORS } from '../../../utils/formatters';

function UnitForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || { title: '', description: '', order: 1, isPublished: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await onSave({ ...form, order: Number(form.order) });
    } catch (err) {
      setError(err?.response?.data?.message || 'Save failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      {error && <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700">{error}</div>}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title</label>
        <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="input-parent" placeholder="e.g. Letters A-E" />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
        <textarea value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-parent min-h-[80px]" placeholder="Brief description..." />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Order</label>
        <input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: e.target.value })} min="1" className="input-parent" />
      </div>
      <label className="flex items-center gap-3 cursor-pointer">
        <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} className="w-4 h-4 rounded" />
        <span className="text-sm font-medium text-gray-700">Published</span>
      </label>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="flex-1 btn-parent-secondary">Cancel</button>
        <button type="submit" disabled={loading} className="flex-1 btn-parent-primary">{loading ? 'Saving...' : 'Save Unit'}</button>
      </div>
    </form>
  );
}

function LessonForm({ units, initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || { title: '', description: '', unitId: units[0]?.id || '', order: 1, xpReward: 10, isPublished: false, difficulty: 'EASY' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await onSave({ ...form, order: Number(form.order), xpReward: Number(form.xpReward) });
    } catch (err) {
      setError(err?.response?.data?.message || 'Save failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      {error && <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700">{error}</div>}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title</label>
        <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="input-parent" />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Unit</label>
        <select value={form.unitId} onChange={(e) => setForm({ ...form, unitId: e.target.value })} className="input-parent">
          {units.map((u) => <option key={u.id} value={u.id}>{u.title}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Order</label>
          <input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: e.target.value })} min="1" className="input-parent" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">XP Reward</label>
          <input type="number" value={form.xpReward} onChange={(e) => setForm({ ...form, xpReward: e.target.value })} min="1" max="100" className="input-parent" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Difficulty</label>
        <select value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })} className="input-parent">
          {['EASY', 'MEDIUM', 'HARD'].map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>
      <label className="flex items-center gap-3 cursor-pointer">
        <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} className="w-4 h-4 rounded" />
        <span className="text-sm font-medium text-gray-700">Published</span>
      </label>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="flex-1 btn-parent-secondary">Cancel</button>
        <button type="submit" disabled={loading} className="flex-1 btn-parent-primary">{loading ? 'Saving...' : 'Save Lesson'}</button>
      </div>
    </form>
  );
}

export default function CurriculumManager() {
  const [units, setUnits] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [activeUnit, setActiveUnit] = useState(null);

  const load = async () => {
    const [ur, lr] = await Promise.all([getUnits({ limit: 100 }), getLessons({ limit: 200 })]);
    setUnits(ur.data.units);
    setLessons(lr.data.lessons);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleSaveUnit = async (data) => {
    if (modal.item) await updateUnit(modal.item.id, data);
    else await createUnit(data);
    setModal(null);
    load();
  };

  const handleDeleteUnit = async (id) => {
    if (!window.confirm('Delete this unit and all its lessons?')) return;
    await deleteUnit(id);
    load();
  };

  const handleSaveLesson = async (data) => {
    if (modal.item) await updateLesson(modal.item.id, data);
    else await createLesson(data);
    setModal(null);
    load();
  };

  const handleDeleteLesson = async (id) => {
    if (!window.confirm('Delete this lesson?')) return;
    await deleteLesson(id);
    load();
  };

  const lessonsForUnit = (unitId) => lessons.filter((l) => l.unitId === unitId);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Curriculum Manager</h1>
          <p className="text-gray-500 text-sm mt-1">{units.length} units · {lessons.length} lessons</p>
        </div>
        <button onClick={() => setModal({ type: 'unit', item: null })} className="btn-parent-primary">
          + New Unit
        </button>
      </div>

      {loading ? (
        <div className="space-y-4">{Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)}</div>
      ) : units.length === 0 ? (
        <EmptyState emoji="📚" title="No units yet" message="Create your first curriculum unit." action={<button onClick={() => setModal({ type: 'unit', item: null })} className="btn-parent-primary">Create Unit</button>} />
      ) : (
        <div className="space-y-4">
          {units.map((unit) => (
            <div key={unit.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div
                className="flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-gray-50 transition"
                onClick={() => setActiveUnit(activeUnit === unit.id ? null : unit.id)}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{activeUnit === unit.id ? '▼' : '▶'}</span>
                  <div>
                    <h2 className="font-bold text-gray-900">{unit.title}</h2>
                    <p className="text-xs text-gray-500">Order {unit.order} · {unit._count?.lessons || 0} lessons · {unit.isPublished ? '✅ Published' : '📝 Draft'}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={(e) => { e.stopPropagation(); setModal({ type: 'lesson', item: null, unitId: unit.id }); }} className="btn-parent-secondary text-xs">+ Lesson</button>
                  <button onClick={(e) => { e.stopPropagation(); setModal({ type: 'unit', item: unit }); }} className="btn-parent-secondary text-xs">Edit</button>
                  <button onClick={(e) => { e.stopPropagation(); handleDeleteUnit(unit.id); }} className="btn-parent-danger text-xs">Delete</button>
                </div>
              </div>

              <AnimatePresence>
                {activeUnit === unit.id && (
                  <motion.div
                    initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                    className="overflow-hidden border-t border-gray-100"
                  >
                    {lessonsForUnit(unit.id).length === 0 ? (
                      <div className="px-6 py-4 text-sm text-gray-500 italic">No lessons yet.</div>
                    ) : (
                      lessonsForUnit(unit.id).map((lesson) => (
                        <div key={lesson.id} className="flex items-center justify-between px-8 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition">
                          <div>
                            <p className="font-semibold text-sm text-gray-900">{lesson.title}</p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${DIFFICULTY_COLORS[lesson.difficulty]}`}>{lesson.difficulty}</span>
                              <span className="text-xs text-gray-500">⚡ {lesson.xpReward} XP</span>
                              <span className="text-xs text-gray-500">{lesson.isPublished ? '✅' : '📝'}</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button onClick={() => setModal({ type: 'lesson', item: lesson })} className="text-xs text-blue-600 hover:underline">Edit</button>
                            <button onClick={() => handleDeleteLesson(lesson.id)} className="text-xs text-red-500 hover:underline">Delete</button>
                          </div>
                        </div>
                      ))
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={modal?.type === 'unit'} onClose={() => setModal(null)} title={modal?.item ? 'Edit Unit' : 'New Unit'}>
        <UnitForm initial={modal?.item} onSave={handleSaveUnit} onCancel={() => setModal(null)} />
      </Modal>

      <Modal isOpen={modal?.type === 'lesson'} onClose={() => setModal(null)} title={modal?.item ? 'Edit Lesson' : 'New Lesson'} size="lg">
        <LessonForm units={units} initial={modal?.item ? { ...modal.item, unitId: modal.item.unitId || modal.item.unit?.id } : { unitId: modal?.unitId || units[0]?.id }} onSave={handleSaveLesson} onCancel={() => setModal(null)} />
      </Modal>
    </div>
  );
}

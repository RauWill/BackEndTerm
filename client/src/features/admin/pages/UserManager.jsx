import { useState, useEffect, useCallback } from 'react';
import { getUsers } from '../../../services/admin.api';
import { SkeletonRow } from '../../../components/ui/SkeletonLoader';
import EmptyState from '../../../components/ui/EmptyState';
import Pagination from '../../../components/ui/Pagination';
import { formatDate } from '../../../utils/formatters';

export default function UserManager() {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async (p, s) => {
    try {
      setLoading(true);
      const res = await getUsers({ page: p, limit: 15, search: s });
      setUsers(res.data.users);
      setPagination(res.data.pagination);
    } catch {
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(page, search); }, [page, search, load]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setSearch(searchInput);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Manager</h1>
          {pagination && <p className="text-gray-500 text-sm mt-1">{pagination.total} parent accounts</p>}
        </div>
      </div>

      <form onSubmit={handleSearch} className="flex gap-3 mb-6">
        <input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search by name or email…"
          className="input-parent flex-1 max-w-sm"
        />
        <button type="submit" className="btn-parent-primary">Search</button>
        {search && (
          <button type="button" onClick={() => { setSearchInput(''); setSearch(''); setPage(1); }} className="btn-parent-secondary">
            Clear
          </button>
        )}
      </form>

      {error && <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm mb-4">{error}</div>}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {['Name', 'Email', 'Children', 'Joined', 'Status'].map((h) => (
                <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}><td colSpan={5}><SkeletonRow /></td></tr>
                ))
              : users.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-900 text-sm">{u.name}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{u.email}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{u._count?.children || 0} children</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{formatDate(u.createdAt)}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${u.isOnboarded ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {u.isOnboarded ? 'Active' : 'Onboarding'}
                      </span>
                    </td>
                  </tr>
                ))
            }
          </tbody>
        </table>

        {!loading && users.length === 0 && (
          <EmptyState emoji="👥" title="No users found" message={search ? `No results for "${search}"` : 'No parent accounts registered yet.'} />
        )}
      </div>

      <Pagination pagination={pagination} onPageChange={setPage} />
    </div>
  );
}

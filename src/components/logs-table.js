// components/LogsTable.jsx
import React, { useState, useEffect } from 'react';
import useLogs from '../hooks/useLogs';
import LogService, { LOG_ACTIONS } from '../services/logService';

const LogsTable = () => {
  const {
    getCurrentUserLogs,
    getCurrentUserStats,
    setPage,
    setItemsPerPage,
    setFilters,
    currentPage,
    itemsPerPage,
    filters
  } = useLogs();
  
  const [logsData, setLogsData] = useState({
    logs: [],
    totalPages: 0,
    totalLogs: 0
  });
  
  const [stats, setStats] = useState(null);
  
  // لود لاگ‌ها هنگام تغییر صفحه یا فیلترها
  useEffect(() => {
    const data = getCurrentUserLogs();
    setLogsData(data);
    
    const userStats = getCurrentUserStats();
    setStats(userStats);
  }, [currentPage, itemsPerPage, filters, getCurrentUserLogs, getCurrentUserStats]);
  
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= logsData.totalPages) {
      setPage(newPage);
    }
  };
  
  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
  };
  
  const handleFilterChange = (filterName, value) => {
    setFilters({ [filterName]: value || null });
  };
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('fa-IR');
  };
  
  const getActionLabel = (action) => {
    const labels = {
      [LOG_ACTIONS.LOGIN]: 'ورود',
      [LOG_ACTIONS.LOGOUT]: 'خروج',
      [LOG_ACTIONS.PAGE_VISIT]: 'بازدید صفحه',
      [LOG_ACTIONS.ERROR]: 'خطا'
    };
    return labels[action] || action;
  };
  
  return (
    <div className="p-4">
      {/* آمار کاربر */}
      {stats && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="text-lg font-bold mb-3">آمار فعالیت</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-white rounded shadow">
              <div className="text-2xl font-bold text-green-600">{stats.totalLogins}</div>
              <div className="text-sm text-gray-600">تعداد ورود</div>
            </div>
            <div className="text-center p-3 bg-white rounded shadow">
              <div className="text-2xl font-bold text-red-600">{stats.totalLogouts}</div>
              <div className="text-sm text-gray-600">تعداد خروج</div>
            </div>
            <div className="text-center p-3 bg-white rounded shadow">
              <div className="text-2xl font-bold text-blue-600">
                {Object.values(stats.pageVisits).reduce((a, b) => a + b, 0)}
              </div>
              <div className="text-sm text-gray-600">بازدید صفحات</div>
            </div>
            <div className="text-center p-3 bg-white rounded shadow">
              <div className="text-sm">
                {stats.lastActivity ? formatDate(stats.lastActivity) : 'بدون فعالیت'}
              </div>
              <div className="text-sm text-gray-600">آخرین فعالیت</div>
            </div>
          </div>
        </div>
      )}
      
      {/* فیلترها */}
      <div className="mb-4 flex flex-wrap gap-4">
        <select
          value={filters.actionType || ''}
          onChange={(e) => handleFilterChange('actionType', e.target.value)}
          className="px-3 py-2 border rounded"
        >
          <option value="">همه اقدامات</option>
          <option value="login">ورود</option>
          <option value="logout">خروج</option>
          <option value="page_visit">بازدید صفحه</option>
        </select>
        
        <input
          type="date"
          value={filters.dateFrom || ''}
          onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
          className="px-3 py-2 border rounded"
        />
        
        <input
          type="date"
          value={filters.dateTo || ''}
          onChange={(e) => handleFilterChange('dateTo', e.target.value)}
          className="px-3 py-2 border rounded"
        />
      </div>
      
      {/* جدول لاگ‌ها */}
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-right">ردیف</th>
              <th className="px-4 py-3 text-right">اقدام</th>
              <th className="px-4 py-3 text-right">صفحه</th>
              <th className="px-4 py-3 text-right">توضیحات</th>
              <th className="px-4 py-3 text-right">تاریخ و زمان</th>
            </tr>
          </thead>
          <tbody>
            {logsData.logs.length > 0 ? (
              logsData.logs.map((log, index) => (
                <tr key={log.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {(currentPage - 1) * itemsPerPage + index + 1}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-sm ${
                      log.action === 'login' ? 'bg-green-100 text-green-800' :
                      log.action === 'logout' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {getActionLabel(log.action)}
                    </span>
                  </td>
                  <td className="px-4 py-3">{log.page || '-'}</td>
                  <td className="px-4 py-3">
                    {JSON.stringify(log.details) || '-'}
                  </td>
                  <td className="px-4 py-3">{formatDate(log.timestamp)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-gray-500">
                  لاگی برای نمایش وجود ندارد
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* Pagination */}
      <div className="mt-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span>تعداد در هر صفحه:</span>
          <select
            value={itemsPerPage}
            onChange={handleItemsPerPageChange}
            className="px-2 py-1 border rounded"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            قبلی
          </button>
          
          <span className="px-3">
            صفحه {currentPage} از {logsData.totalPages || 1}
          </span>
          
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === logsData.totalPages}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            بعدی
          </button>
        </div>
        
        <div className="text-sm text-gray-600">
          کل رکوردها: {logsData.totalLogs}
        </div>
      </div>
    </div>
  );
};

export default LogsTable;
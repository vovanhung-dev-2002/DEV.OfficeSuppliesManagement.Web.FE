import React from 'react';
import './DataTable.css';

/**
 * Reusable DataTable component with pagination.
 *
 * @param {Object} props
 * @param {string} props.title - Table title
 * @param {Array} props.columns - Column definitions [{key, label, render}]
 * @param {Array} props.data - Table data array
 * @param {number} props.page - Current page
 * @param {number} props.totalPages - Total pages
 * @param {Function} props.onPageChange - Page change callback
 * @param {React.ReactNode} props.actions - Toolbar action buttons
 */
const DataTable = ({ title, columns, data, page, totalPages, onPageChange, actions }) => {
  if (!data || data.length === 0) {
    return (
      <div className="data-table-container">
        {title && (
          <div className="data-table-toolbar">
            <div className="data-table-toolbar-title">{title}</div>
          </div>
        )}
        <div className="empty-state">
          <p>Không có dữ liệu</p>
        </div>
      </div>
    );
  }

  return (
    <div className="data-table-container">
      {/* Toolbar */}
      {(title || actions) && (
        <div className="data-table-toolbar">
          {title && <div className="data-table-toolbar-title">{title}</div>}
          {actions && <div className="data-table-toolbar-actions">{actions}</div>}
        </div>
      )}

      {/* Table */}
      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} style={col.width ? { width: col.width } : undefined}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={row.id || rowIndex}>
                {columns.map((col) => (
                  <td key={col.key}>
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="data-table-pagination">
          <div className="data-table-info">
            Trang {page} / {totalPages}
          </div>
          <div className="data-table-page-btns">
            <button
              className="data-table-page-btn"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
            >
              ‹
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                className={`data-table-page-btn ${p === page ? 'active' : ''}`}
                onClick={() => onPageChange(p)}
              >
                {p}
              </button>
            ))}
            <button
              className="data-table-page-btn"
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
            >
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;

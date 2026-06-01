function TransactionList({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-10 text-center">
        <p className="text-gray-300 text-5xl mb-3">&#128176;</p>
        <p className="text-gray-400 font-medium">No transactions yet</p>
        <p className="text-gray-300 text-sm mt-1">Add one above to get started</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        History
        <span className="text-gray-400 text-sm font-normal ml-2">({transactions.length})</span>
      </h2>
      <ul className="divide-y divide-gray-100">
        {transactions.map((t) => (
          <li key={t.id} className="flex justify-between items-center py-3 group">
            <div className="flex items-center gap-3">
              <span className={`w-1 h-8 rounded-full ${
                t.type === 'income' ? 'bg-emerald-400' : 'bg-red-400'
              }`} />
              <div>
                <p className="text-gray-800 font-medium">{t.description}</p>
                <p className="text-gray-400 text-xs">{t.type === 'income' ? 'Income' : 'Expense'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`font-semibold ${
                t.type === 'income' ? 'text-emerald-500' : 'text-red-500'
              }`}>
                {t.type === 'income' ? '+' : '-'}${Number(t.amount).toFixed(2)}
              </span>
              <button
                onClick={() => onDelete(t.id)}
                className="text-gray-300 hover:text-red-500 transition opacity-0 group-hover:opacity-100 text-lg leading-none"
                title="Delete"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TransactionList

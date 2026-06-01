function Balance({ income, expense, balance }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
      <p className="text-gray-500 text-sm uppercase tracking-widest text-center font-medium">
        Your Balance
      </p>
      <p className={`text-4xl font-bold text-center my-2 transition-colors ${
        balance >= 0 ? 'text-emerald-600' : 'text-red-600'
      }`}>
        ${balance.toFixed(2)}
      </p>
      <div className="flex justify-between mt-5 pt-5 border-t border-gray-100">
        <div className="text-center flex-1 border-r border-gray-100">
          <p className="text-emerald-500 text-lg font-semibold">+${income.toFixed(2)}</p>
          <p className="text-gray-400 text-xs uppercase tracking-wide mt-1">Income</p>
        </div>
        <div className="text-center flex-1">
          <p className="text-red-500 text-lg font-semibold">-${expense.toFixed(2)}</p>
          <p className="text-gray-400 text-xs uppercase tracking-wide mt-1">Expense</p>
        </div>
      </div>
    </div>
  )
}

export default Balance

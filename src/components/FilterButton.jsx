const FilterButton = ({ filter, isActive, onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full p-4 rounded-md border-2 transition-all duration-200 ease-in-out
        flex flex-col items-center space-y-2 min-h-[100px]
        ${isActive 
          ? 'border-primary bg-primary/10 text-primary' 
          : 'border-border bg-surface text-textPrimary hover:border-primary/50 hover:bg-primary/5'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:scale-[1.02]'}
        focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
      `}
    >
      {/* Filter Preview Circle */}
      <div 
        className={`
          w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500
          transition-all duration-200 ease-in-out
          ${isActive ? 'scale-110' : ''}
        `}
        style={{ filter: filter.cssFilter }}
      />
      
      <div className="text-center">
        <span className="font-medium text-sm">
          {filter.name}
        </span>
        {isActive && (
          <div className="text-xs opacity-75 mt-1">
            Active
          </div>
        )}
      </div>
    </button>
  )
}

export default FilterButton
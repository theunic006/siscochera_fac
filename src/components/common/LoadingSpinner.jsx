const LoadingSpinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'loading-sm',
    md: 'loading-md',
    lg: 'loading-lg'
  }

  return (
    <div className={`flex justify-center items-center ${className}`}>
      <span className={`loading loading-spinner ${sizes[size]}`}></span>
    </div>
  )
}

export default LoadingSpinner

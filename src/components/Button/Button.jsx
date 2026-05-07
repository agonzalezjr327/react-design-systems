// Reusable button component
// props = values passed into the component

const Button = ({
  children,
  variant = 'primary',
  onClick
}) => {

  // Different styles based on variant
  const styles = {
    primary: 'bg-blue-500 hover:bg-blue-600 text-white',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-black'
  }

  return (
    <button
      onClick={onClick}
      className={`
        px-4
        py-2
        rounded-xl
        transition
        font-semibold
        ${styles[variant]}
      `}
    >
      {children}
    </button>
  )
}

export default Button
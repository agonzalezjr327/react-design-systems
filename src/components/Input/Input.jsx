const Input = ({ placeholder }) => {
  return (
    <input
      placeholder={placeholder}
      className="
        border
        rounded-xl
        px-4
        py-2
        w-full
        outline-none
        focus:ring-2
        focus:ring-blue-400
      "
    />
  )
}

export default Input
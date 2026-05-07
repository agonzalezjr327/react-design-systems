const Card = ({ title, description }) => {
  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 border">
      <h2 className="text-2xl font-bold mb-2">
        {title}
      </h2>

      <p className="text-gray-600">
        {description}
      </p>
    </div>
  )
}

export default Card
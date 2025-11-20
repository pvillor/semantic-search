export function ErrorIndicator({ message }) {
  return (
    <div className="bg-red-900 text-white px-4 py-2 rounded-lg">
      {message}
    </div>
  )
}
function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-2 text-primary">
      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <p className="text-lg font-medium">Loading...</p>
    </div>
  )
}

export default Loading

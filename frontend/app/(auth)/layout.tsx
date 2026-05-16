export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-purple rounded-lg" />
            <h1 className="text-2xl font-bold">Primart</h1>
          </div>
          <p className="text-gray-600">
            Learn computer science through play, creativity, and real-world projects
          </p>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function Settings() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md p-6 rounded-2xl border shadow-lg 
      bg-white dark:bg-[hsl(230,15%,12%)] 
      border-gray-200 dark:border-white/10">

        <h2 className="text-xl font-semibold mb-4 text-center">
          Settings
        </h2>

        <div className="space-y-4">

          <button className="w-full py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition">
            Change Password
          </button>

          <button className="w-full py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition">
            Notification Settings
          </button>

          <button className="w-full py-2 rounded-lg text-red-500 hover:bg-red-500/10 transition">
            Delete Account
          </button>

        </div>

      </div>
    </div>
  );
}
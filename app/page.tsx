import Estimation from "./components/Estimation";

export default function Home() {
  return (
    <main className="min-h-screen bg-[url('/background.webp')] bg-cover bg-fixed bg-center">
      <div>
        <div className="mx-auto max-w-2xl px-3">
          <div className="pt-30 sm:pt-50">
            <h1 className="text-2xl font-bold text-gray-100 sm:text-4xl">
              BUY WITHOUT SELLING
            </h1>
            <p className="mt-5 text-xl font-bold text-gray-100">
              A collateralized purchase and savings system for the age of
              inflation.
            </p>
          </div>

          <div className="mt-10">
            <span className="rounded-2xl bg-gray-50 px-2 py-1">Step 1</span>
          </div>
          <h2 className="mt-1 mb-5 text-2xl text-gray-50">
            Estimation example
          </h2>
          <Estimation />
        </div>
      </div>
    </main>
  );
}

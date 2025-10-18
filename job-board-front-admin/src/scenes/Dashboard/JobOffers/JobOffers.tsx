import JobOffersTable from "./components/JobOffersTable/JobOffersTable"

export default function JobOffers() {
  return (
    <>
      <div className="p-4 bg-gray-800 block sm:flex items-center justify-between border-b border-gray-700">
        <div className="w-full mb-1">
          <h1 className="text-xl font-semibold text-white sm:text-2xl">
            All job offers
          </h1>
        </div>
      </div>
      <JobOffersTable />
    </>
  )
}

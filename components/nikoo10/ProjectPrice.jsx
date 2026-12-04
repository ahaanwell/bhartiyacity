import { Download } from "lucide-react";
import { ProjectLeadButton } from "@/components/nikoo10/ProjectLeadModalProvider";

const priceRows = [
  { type: "Studio", size: "On Request", price: "₹ 1.45 Cr* Onwards" },
  { type: "1 BHK", size: "On Request", price: "On Request" },
  { type: "2 BHK", size: "On Request", price: "On Request" },
  { type: "3 BHK", size: "On Request", price: "On Request" },
  { type: "3.5 BHK", size: "On Request", price: "On Request" },
  { type: "4 BHK", size: "On Request", price: "On Request" },
  { type: "4.5 BHK", size: "On Request", price: "On Request" },
];

const downloadButtonClassName =
  "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md bg-primary px-2.5 text-xs font-semibold text-white transition-colors hover:bg-primary-dark";

function UnitDetailsButton({ unitType }) {
  return (
    <ProjectLeadButton
      ariaLabel={`Request details for ${unitType}`}
      className={downloadButtonClassName}
      interest={`Download details request for ${unitType}`}
      modelBtnLabel="Send Request"
      modelHeading={`Request ${unitType} details`}
      title="Open the enquiry form to request details"
    >
      <Download aria-hidden="true" className="h-3.5 w-3.5" />
      Download
    </ProjectLeadButton>
  );
}

export default function ProjectPrice() {
  return (
    <section
      aria-labelledby="project-price-title"
      className="scroll-mt-20 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      id="price"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto mb-7 max-w-3xl text-center sm:mb-9">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary sm:text-sm">
            Price & configurations
          </p>
          <h2
            className="mt-3 text-3xl leading-tight font-bold tracking-tight text-gray-900 sm:text-4xl"
            id="project-price-title"
          >
            Nikoo Homes 10 price list
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Studio apartments start at ₹1.45 Cr* onwards. Unit sizes and pricing
            for other apartment configurations are available on request.
          </p>
        </div>

        <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white lg:block">
          <table className="w-full table-fixed text-left">
            <thead className="bg-[#f7f8fa]">
              <tr>
                <th
                  className="w-[20%] px-3 py-3 text-xs font-semibold text-gray-600 sm:px-5 sm:text-sm"
                  scope="col"
                >
                  Unit Type
                </th>
                <th
                  className="w-[18%] px-3 py-3 text-xs font-semibold text-gray-600 sm:px-5 sm:text-sm"
                  scope="col"
                >
                  Unit Size
                </th>
                <th
                  className="w-[38%] px-3 py-3 text-xs font-semibold text-gray-600 sm:px-5 sm:text-sm"
                  scope="col"
                >
                  Starting Price
                </th>
                <th
                  className="w-[24%] px-3 py-3 text-xs font-semibold text-gray-600 sm:px-5 sm:text-sm"
                  scope="col"
                >
                  Download
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {priceRows.map((row) => (
                <tr key={row.type}>
                  <th
                    className="px-3 py-3 text-xs font-semibold text-gray-900 sm:px-5 sm:py-4 sm:text-sm"
                    scope="row"
                  >
                    {row.type}
                  </th>
                  <td className="px-3 py-3 text-xs text-gray-600 sm:px-5 sm:py-4 sm:text-sm">
                    {row.size}
                  </td>
                  <td
                    className={`px-3 py-3 text-xs font-semibold sm:px-5 sm:py-4 sm:text-sm ${
                      row.type === "Studio" ? "text-primary" : "text-gray-600"
                    }`}
                  >
                    {row.price}
                  </td>
                  <td className="px-3 py-3 sm:px-5 sm:py-4">
                    <UnitDetailsButton unitType={row.type} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:hidden">
          {priceRows.map((row) => (
            <article
              className="rounded-lg border border-gray-200 bg-white p-4 shadow-[0_4px_14px_rgba(27,39,58,0.04)]"
              key={row.type}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-bold text-gray-900">{row.type}</h3>
                <span
                  className={`text-right text-xs font-semibold ${
                    row.type === "Studio" ? "text-primary" : "text-gray-700"
                  }`}
                >
                  {row.price}
                </span>
              </div>
              <p className="mt-2 text-xs text-gray-500">
                Unit size: <span className="font-medium text-gray-700">{row.size}</span>
              </p>
              <div className="mt-3 flex justify-end">
                <UnitDetailsButton unitType={row.type} />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#f7f8fa] p-4 sm:flex-row sm:items-center sm:p-5">
          <p className="max-w-2xl text-sm leading-6 text-gray-600">
            *Studio starting price as provided. Contact the project team for
            current pricing, unit sizes, and availability.
          </p>
          <ProjectLeadButton
            className="enquiry-button shrink-0"
            interest="Current pricing, unit sizes, and availability"
            modelBtnLabel="Request Pricing"
            modelHeading="Request Nikoo Homes 10 price details"
          >
            Request Price Details
          </ProjectLeadButton>
        </div>
      </div>
    </section>
  );
}

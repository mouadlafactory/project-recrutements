import { useState } from "react";
import IsAdmin from "../components/is-admin.jsx";
const mockStudents = [
  {
    id: 1,
    firstName: "Jean",
    lastName: "Dupont",
    email: "jean.dupont@email.com",
    educationLevel: "BAC+3",
    studyDomain: "Informatique",
    registrationDate: "2025-08-05",
  },
  {
    id: 2,
    firstName: "Marie",
    lastName: "Laurent",
    email: "marie.laurent@email.com",
    educationLevel: "BAC+5",
    studyDomain: "Biologie",
    registrationDate: "2025-08-05",
  },
  {
    id: 3,
    firstName: "Thomas",
    lastName: "Martin",
    email: "thomas.martin@email.com",
    educationLevel: "BAC+2",
    studyDomain: "Commerce",
    registrationDate: "2025-08-06",
  },
  {
    id: 4,
    firstName: "Sophie",
    lastName: "Bernard",
    email: "sophie.bernard@email.com",
    educationLevel: "BAC+5",
    studyDomain: "Droit",
    registrationDate: "2025-08-07",
  },
  {
    id: 5,
    firstName: "Lucas",
    lastName: "Petit",
    email: "lucas.petit@email.com",
    educationLevel: "BAC+3",
    studyDomain: "Informatique",
    registrationDate: "2025-08-08",
  },
];
export default function Students() {
  const [students, setStudents] = useState(mockStudents);
  const [filtredItems, setFiltredItems] = useState({
    educationLevel: "",
    studyDomain: "",
    startDate: "",
    endDate: "",
  });

  const filteredStudents = students.filter((student) => {
    const matchesEducation =
      !filtredItems.educationLevel ||
      student.educationLevel === filtredItems.educationLevel;
    const matchesDomain =
      !filtredItems.studyDomain ||
      student.studyDomain === filtredItems.studyDomain;
    const matchesStartDate =
      !filtredItems.startDate ||
      student.registrationDate >= filtredItems.startDate;
    const matchesEndDate =
      !filtredItems.endDate || student.registrationDate <= filtredItems.endDate;
    return (
      matchesEducation && matchesDomain && matchesStartDate && matchesEndDate
    );
  });

  const handleExportCSV = () => {
    const headers = [
      "Name",
      "Email",
      "Education Level",
      "Study Domain",
      "Registration Date",
    ];
    const rows = filteredStudents.map((student) => [
      `${student.firstName} ${student.lastName}`,
      student.email,
      student.educationLevel,
      student.studyDomain,
      student.registrationDate,
    ]);

    // Create CSV content with explicit line breaks
    let csvContent = "";

    // Add headers
    csvContent += headers.join(",") + "\\r\\n";

    // Add each row with Windows-style line endings
    rows.forEach((row) => {
      // Wrap each field in quotes to handle special characters
      const formattedRow = row.map((field) => `"${field}"`).join(",");
      csvContent += formattedRow + "\\r\\n";
    });

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;line-endings=CRLF",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "students_list.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Étudiants</h1>
          <p className="text-sm text-gray-500">
            Gérez les étudiants de votre école avec notre plateforme.
          </p>
        </div>
        <IsAdmin>
          <button className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-md border border-gray-200 shadow-md font-medium">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-download-icon lucide-download"
            >
              <path d="M12 15V3" />
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <path d="m7 10 5 5 5-5" />
            </svg>
            <span className="text-sm font-semibold" onClick={handleExportCSV}>
              Exporter CSV
            </span>
          </button>
        </IsAdmin>
      </div>

      {/* Filter */}
      <div className="flex flex-col gap-4 mt-8 bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-funnel-icon lucide-funnel"
          >
            <path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" />
          </svg>
          <span className="text-md font-semibold">Filtres</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-1">
          <select
            className="w-full bg-white border border-gray-200 rounded-md p-1"
            onChange={(e) => {
              setFiltredItems({
                ...filtredItems,
                educationLevel: e.target.value,
              });
            }}
            name="educationLevel"
          >
            <option value="">Niveau d'études</option>
            <option value="BAC+1">BAC+1</option>
            <option value="BAC+2">BAC+2</option>
            <option value="BAC+3">BAC+3</option>
            <option value="BAC+4">BAC+4</option>
            <option value="BAC+5">BAC+5</option>
          </select>
          <select
            className="w-full bg-white border border-gray-200 rounded-md p-1"
            onChange={(e) => {
              setFiltredItems({ ...filtredItems, studyDomain: e.target.value });
            }}
            name="studyDomain"
          >
            <option value="">Domaine d'études</option>
            <option value="Informatique">Informatique</option>
            <option value="Biologie">Biologie</option>
            <option value="Commerce">Commerce</option>
            <option value="Droit">Droit</option>
          </select>

          <input
            type="date"
            className="w-full bg-white border border-gray-200 rounded-md p-2"
            placeholder="Start date"
            onChange={(e) => {
              setFiltredItems({ ...filtredItems, startDate: e.target.value });
            }}
            name="startDate"
          />
          <input
            type="date"
            className="w-full bg-white border border-gray-200 rounded-md p-2"
            placeholder="End date"
            onChange={(e) => {
              setFiltredItems({ ...filtredItems, endDate: e.target.value });
            }}
            name="endDate"
          />
          <button
            className="bg-white text-black px-4 py-2 rounded-md w-full border border-gray-200 font-semibold flex items-center justify-center gap-2"
            onClick={() =>
              setFiltredItems({
                educationLevel: "",
                studyDomain: "",
                startDate: "",
                endDate: "",
              })
            }
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-rotate-ccw-icon lucide-rotate-ccw"
            >
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span className="text-sm font-semibold">Réinitialiser</span>
          </button>
        </div>
      </div>

      {/* Tables */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-md overflow-hidden mt-4">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100">
            <thead>
              <tr className="bg-gray-50">
                <th scope="col" className="px-6 py-3 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nom
                    </span>
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </span>
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Niveau
                    </span>
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Domaine
                    </span>
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </span>
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-right">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredStudents.map((student) => (
                <tr
                  key={student.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-medium text-sm">
                        {student.firstName[0]}
                        {student.lastName[0]}
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">
                          {student.firstName} {student.lastName}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{student.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {student.educationLevel}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      {student.studyDomain}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {student.registrationDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                    <button className="text-gray-400 hover:text-red-600 transition-colors">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-5 h-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                        />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

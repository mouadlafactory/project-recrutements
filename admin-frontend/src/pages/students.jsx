import { useState, useEffect } from "react";
import IsAdmin from "../components/is-admin.jsx";
import api from "../config/api.js";
export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPrevPage: false
  });

  const [filters, setFilters] = useState({
    niveau: "",
    domaine: "",
    startDate: "",
    endDate: "",
  });

  // Fetch students with filters and pagination
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError(null);

      // Build query parameters
      const params = new URLSearchParams({
        page: pagination.page,
        limit: pagination.limit
      });

      if (filters.niveau) params.append('niveau', filters.niveau);
      if (filters.domaine) params.append('domaine', filters.domaine);
      // Add date filtering if needed in the future

      const response = await api.get(`/api/applicants?${params.toString()}`);
      
      if (response.status === 200) {
        // Map backend data structure to frontend structure
        const mappedStudents = response.data.applicants.map(applicant => ({
          id: applicant._id,
          firstName: applicant.nom.split(' ')[0],
          lastName: applicant.nom.split(' ')[1] || '',
          email: applicant.email,
          educationLevel: applicant.niveau,
          studyDomain: applicant.domaine,
          registrationDate: new Date(applicant.createdAt).toISOString().split('T')[0],
          status: applicant.status
        }));

        setStudents(mappedStudents);
        setPagination(prev => ({
          ...prev,
          ...response.data.pagination
        }));
      }
    } catch (err) {
      setError(err.message || 'Une erreur est survenue lors du chargement des données');
    } finally {
      setLoading(false);
    }
  };

  // Fetch students when component mounts or filters/pagination change
  useEffect(() => {
    fetchStudents();
  }, [pagination.page, pagination.limit, filters]);

  const handleExportCSV = () => {
    const headers = [
      "Name",
      "Email",
      "Education Level",
      "Study Domain",
      "Registration Date",
    ];
    const rows = students.map((student) => [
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
            value={filters.niveau}
            onChange={(e) => {
              setFilters(prev => ({
                ...prev,
                niveau: e.target.value
              }));
              setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page on filter change
            }}
            name="niveau"
          >
            <option value="">Niveau d'études</option>
            <option value="Bac">Bac</option>
            <option value="Bac1">Bac1</option>
            <option value="Bac2">Bac2</option>
            <option value="Bac3">Bac3</option>
            <option value="Bac4">Bac4</option>
            <option value="Bac5">Bac+5</option>
            <option value="Doctorat">Doctorat</option>
          </select>
          <select
            className="w-full bg-white border border-gray-200 rounded-md p-1"
            value={filters.domaine}
            onChange={(e) => {
              setFilters(prev => ({
                ...prev,
                domaine: e.target.value
              }));
              setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page on filter change
            }}
            name="domaine"
          >
            <option value="">Domaine d'études</option>
            <option value="Développement Web">Développement Web</option>
            <option value="Intelligence Artificielle">Intelligence Artificielle</option>
            <option value="Cybersécurité">Cybersécurité</option>
            <option value="DevOps">DevOps</option>
            <option value="Data Science">Data Science</option>
            <option value="Design UI/UX">Design UI/UX</option>
            <option value="Développement Mobile">Développement Mobile</option>
            <option value="Cloud Computing">Cloud Computing</option>
          </select>

          <input
            type="date"
            className="w-full bg-white border border-gray-200 rounded-md p-2"
            placeholder="Start date"
            value={filters.startDate}
            onChange={(e) => {
              setFilters(prev => ({
                ...prev,
                startDate: e.target.value
              }));
              setPagination(prev => ({ ...prev, page: 1 }));
            }}
            name="startDate"
          />
          <input
            type="date"
            className="w-full bg-white border border-gray-200 rounded-md p-2"
            placeholder="End date"
            value={filters.endDate}
            onChange={(e) => {
              setFilters(prev => ({
                ...prev,
                endDate: e.target.value
              }));
              setPagination(prev => ({ ...prev, page: 1 }));
            }}
            name="endDate"
          />
          <button
            className="bg-white text-black px-4 py-2 rounded-md w-full border border-gray-200 font-semibold flex items-center justify-center gap-2"
            onClick={() => {
              setFilters({
                niveau: "",
                domaine: "",
                startDate: "",
                endDate: "",
              });
              setPagination(prev => ({ ...prev, page: 1 }));
            }}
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
              {students.map((student) => (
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
        
        {/* Loading and Error States */}
        {loading && (
          <div className="flex justify-center items-center p-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          </div>
        )}
        
        {error && (
          <div className="text-red-500 text-center p-4">
            {error}
          </div>
        )}

        {/* Pagination Controls */}
        {!loading && !error && students.length > 0 && (
          <div className="px-6 py-4 flex items-center justify-between border-t border-gray-200">
            <div className="flex-1 flex justify-between sm:hidden">
              <button
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                disabled={!pagination.hasPrevPage}
                className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                  pagination.hasPrevPage 
                    ? 'bg-white text-gray-700 hover:bg-gray-50' 
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Précédent
              </button>
              <button
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                disabled={!pagination.hasNextPage}
                className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                  pagination.hasNextPage 
                    ? 'bg-white text-gray-700 hover:bg-gray-50' 
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Suivant
              </button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  Affichage de{' '}
                  <span className="font-medium">{((pagination.page - 1) * pagination.limit) + 1}</span>
                  {' '}à{' '}
                  <span className="font-medium">
                    {Math.min(pagination.page * pagination.limit, pagination.total)}
                  </span>
                  {' '}sur{' '}
                  <span className="font-medium">{pagination.total}</span>
                  {' '}résultats
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <button
                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                    disabled={!pagination.hasPrevPage}
                    className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 text-sm font-medium ${
                      pagination.hasPrevPage 
                        ? 'bg-white text-gray-500 hover:bg-gray-50' 
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <span className="sr-only">Précédent</span>
                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                  
                  {/* Page numbers */}
                  {[...Array(pagination.totalPages)].map((_, idx) => (
                    <button
                      key={idx + 1}
                      onClick={() => setPagination(prev => ({ ...prev, page: idx + 1 }))}
                      className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                        pagination.page === idx + 1
                          ? 'z-10 bg-indigo-50 border-indigo-500 text-indigo-600'
                          : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                    disabled={!pagination.hasNextPage}
                    className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 text-sm font-medium ${
                      pagination.hasNextPage 
                        ? 'bg-white text-gray-500 hover:bg-gray-50' 
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <span className="sr-only">Suivant</span>
                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}

        {/* No Results Message */}
        {!loading && !error && students.length === 0 && (
          <div className="text-center p-4 text-gray-500">
            Aucun candidat trouvé
          </div>
        )}
      </div>
    </div>
  );
}

import { useBawabaLstore } from "../hooks/context-api.jsx";

const TestContext2 = () => {
  const { currentUser, isAdmin, isAuthenticated } = useBawabaLstore();
  return <div className="bg-red-500 text-white p-2 rounded-md">TestContext2 {currentUser?.email}</div>;
};

export default TestContext2;
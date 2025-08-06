import { useBawabaLstore } from "../hooks/context-api.jsx";

const TestContext = () => {
  const { currentUser, isAdmin, isAuthenticated } = useBawabaLstore();
  return (
    <div>
      TestContext {currentUser?.email}
    </div>
  );
};

export default TestContext;

// Home page of the (dashboard) Route Group — now also hosts the
// @layer/@apply lecture demo: a custom .btn class and its utility override.
const DashboardHome = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold">This is the admin section</h1>

      {/* 1️⃣ Custom class from the components layer → blue button */}
      <button type="button" className="btn mt-4">
        Demo Button
      </button>

      {/* 2️⃣ Same class + a utility override → GREEN wins, proving that
          utilities layer beats the components layer */}
      <button type="button" className="btn mt-4 ml-2 bg-green-500">
        Overridden Button
      </button>
    </div>
  );
};

export default DashboardHome;
import { Outlet } from "react-router";

function Main() {
  return (
    <>
      <section className="max-w-6xl mx-auto px-6 my-8">
        <Outlet />
      </section>
    </>
  );
}

export default Main;

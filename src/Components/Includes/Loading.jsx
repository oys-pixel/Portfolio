import "./Loading.css";
function Loading() {
  return (
    <div className="inLoader">
      <div className="loader"></div>
    </div>
  );
}
export default Loading;

export const MainLoading = () => {
  return (
    <div className="blocker">
      <div className="loader"></div>
    </div>
  );
};

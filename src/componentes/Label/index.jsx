import "./label.estilos.css";
export function Label({ children, htmlFor }) {
  // function Label (props) {
  return (
    //<label htmlFor={props.htmlFor}>{props.children}</label>
    <label className="label" htmlFor={htmlFor}>{children}</label>
  );
}

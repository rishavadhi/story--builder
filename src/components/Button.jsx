function Button({ onClick, label, secondary, danger, disabled }) {
  let className = "btn";
  if (secondary) className += " btn-secondary";
  if (danger) className += " btn-danger";

  return (
    <button className={className} onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}

export default Button;
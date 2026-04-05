export default function Button({
  text,
  onClick,
  variant,
}: {
  text: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
}) {
  return (
    <button
      onClick={onClick}
      style={{
        fontSize: "16px",
        fontFamily: "Times New Roman",
        backgroundColor: variant === "primary" ? "#99AD7A" : "#546B41",
        color: "white",
        width: "100px",

        padding: "10px",
        marginTop: "10px",
      }}
    >
      {text}
    </button>
  );
}

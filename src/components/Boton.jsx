const Boton = ({ texto, type = 'button', onClick, estilo = {} }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="btn"
      style={estilo}
    >
      {texto}
    </button>
  );
};

export default Boton;

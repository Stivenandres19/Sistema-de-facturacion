const TarjetaEstadistica = ({ titulo, valor }) => {
  return (
    <div className="stat-box">
      <h3>{titulo}</h3>
      <p className="value">{valor}</p>
    </div>
  );
};

export default TarjetaEstadistica;

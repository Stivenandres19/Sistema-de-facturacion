const MensajeError = ({ mensaje }) => {
  if (!mensaje) return null;

  return (
    <p style={{ color: 'red', textAlign: 'center' }}>
      {mensaje}
    </p>
  );
};

export default MensajeError;

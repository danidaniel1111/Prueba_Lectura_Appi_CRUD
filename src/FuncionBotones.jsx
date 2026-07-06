export function FuncionBotones({
  lista_empleados,

  setter_crear,
  setter_borrar,
  setter_update,
}) {
  const controlador_boton_crear = () => {
    setter_borrar(false);
    setter_update(false);
    setter_crear((prev) => !prev);
  };
  const controlador_boton_borrar = () => {
    setter_crear(false);
    setter_update(false);
    setter_borrar((prev) => !prev);
  };
  const controlador_boton_update = () => {
    setter_borrar(false);
    setter_crear(false);
    setter_update((prev) => !prev);
  };
  const controlador_boton_volver = () => {
    setter_borrar(false);
    setter_crear(false);
    setter_update(false);
  };
  return (
    <>
      <div className="contenedor_botones_acciones">
        <button
          className="boton_crear"
          onClick={() => controlador_boton_crear()}
        >
          Crear nuevo Post
        </button>
        <button
          className="boton_update"
          onClick={() => controlador_boton_update()}
        >
          Actualizar Post
        </button>
        <button
          className="boton_delete"
          onClick={() => controlador_boton_borrar()}
        >
          Borrar Post
        </button>
        <span className="boton_volver">
          <button onClick={() => controlador_boton_volver()}>Volver</button>
        </span>
      </div>
    </>
  );
}
